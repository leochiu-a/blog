import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { describe, expect, it } from "vitest";
import remarkImportFigures from "./remark-import-figures.mjs";

const POST = new URL("../../content/blog/post.md", import.meta.url).pathname;

/** The tree a post compiles from, after the plugin has been over it. */
function transform(markdown: string) {
  const processor = unified().use(remarkParse).use(remarkMdx).use(remarkImportFigures);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return processor.runSync(processor.parse(markdown), { path: POST }) as any;
}

/** Every import the plugin added, as `[local name, source]`. */
function imports(markdown: string): [string, string][] {
  const [first] = transform(markdown).children;
  if (first?.type !== "mdxjsEsm") return [];
  return first.data.estree.body.map(
    (node: { specifiers: { local: { name: string } }[]; source: { value: string } }) => [
      node.specifiers[0].local.name,
      node.source.value,
    ],
  );
}

describe("remarkImportFigures", () => {
  it("imports a Figure's file from public, relative to the post", () => {
    expect(imports('<Figure src="/blog-images/a.webp" alt="" />')).toEqual([
      ["_figure0", "../../../public/blog-images/a.webp"],
    ]);
  });

  it("points `src` at the imported file's hashed url and leaves the rest alone", () => {
    const figure = transform('<Figure src="/blog-images/a.webp" alt="圖" width={10} />')
      .children[1];
    const [src, alt, width] = figure.attributes;

    expect(src.value.data.estree.body[0].expression).toMatchObject({
      type: "MemberExpression",
      object: { name: "_figure0" },
      property: { name: "src" },
    });
    expect(alt.value).toBe("圖");
    expect(width.value.value).toBe("10");
  });

  it("imports a file used twice only once", () => {
    const twice = '<Figure src="/blog-images/a.webp" />\n\n<Figure src="/blog-images/a.webp" />';
    expect(imports(twice)).toHaveLength(1);
  });

  it("reaches a Figure nested inside another block", () => {
    expect(imports('- item\n\n  <Figure src="/blog-images/a.webp" />')).toHaveLength(1);
  });

  it("leaves remote images and other components as they were written", () => {
    expect(imports('<Figure src="https://example.com/a.webp" />')).toEqual([]);
    expect(imports('<Clip src="/blog-videos/a.mp4" />')).toEqual([]);
  });
});
