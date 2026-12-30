import path from "node:path";
import { fileURLToPath } from "node:url";

const PUBLIC_DIR = fileURLToPath(new URL("../../../public", import.meta.url));

/**
 * Turns `<Figure src="/blog-images/a.webp" />` into a static import, so the url
 * a post ships carries a hash of the file: replacing a picture under the same
 * name changes its url, and nothing downstream can go on serving the old one.
 *
 * Posts keep writing the plain `public/` path. The editor, the newsletter email
 * and `ogImage` all read that path as it is, and it still resolves.
 *
 * Only the import's `.src` is passed on, which keeps `src` a string: `Figure`
 * already gets its dimensions from the post.
 *
 * Hand-written because `rehype-mdx-import-media` rewrites markdown images only —
 * it skips JSX elements, and paths that start with a slash. `.mjs` because
 * Turbopack loads the plugin by path, straight into Node.
 */
export default function remarkImportFigures() {
  return (tree, file) => {
    /** Import source → the identifier it is bound to. */
    const names = new Map();

    for (const src of figureSources(tree)) {
      const target = path.relative(path.dirname(file.path), path.join(PUBLIC_DIR, src.value));
      const source = target.split(path.sep).join("/");
      if (!names.has(source)) names.set(source, `_figure${names.size}`);

      src.value = {
        type: "mdxJsxAttributeValueExpression",
        value: `${names.get(source)}.src`,
        data: {
          estree: program({
            type: "ExpressionStatement",
            expression: {
              type: "MemberExpression",
              object: { type: "Identifier", name: names.get(source) },
              property: { type: "Identifier", name: "src" },
              computed: false,
              optional: false,
            },
          }),
        },
      };
    }

    if (names.size === 0) return;

    const declarations = [...names].map(([source, name]) => ({
      type: "ImportDeclaration",
      attributes: [],
      specifiers: [{ type: "ImportDefaultSpecifier", local: { type: "Identifier", name } }],
      source: { type: "Literal", value: source },
    }));
    tree.children.unshift({
      type: "mdxjsEsm",
      value: "",
      data: { estree: program(...declarations) },
    });
  };
}

/** The `src` attribute of every `Figure` that names a file in `public/`. */
function* figureSources(node) {
  if (node.name === "Figure") {
    const src = node.attributes.find((attribute) => attribute.name === "src");
    if (typeof src?.value === "string" && src.value.startsWith("/")) yield src;
  }
  for (const child of node.children ?? []) yield* figureSources(child);
}

function program(...body) {
  return { type: "Program", sourceType: "module", body };
}
