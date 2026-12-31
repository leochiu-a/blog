// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeadingField } from "./HeadingField";

afterEach(cleanup);

function renderField() {
  const onEnter = vi.fn();
  render(
    <HeadingField value="" onChange={() => {}} onEnter={onEnter} placeholder="副標" className="" />,
  );
  return { onEnter, field: screen.getByPlaceholderText("副標") };
}

describe("HeadingField", () => {
  it("moves on to the body on Enter", () => {
    const { onEnter, field } = renderField();
    fireEvent.keyDown(field, { key: "Enter" });

    expect(onEnter).toHaveBeenCalledOnce();
  });

  it("leaves the Enter that commits an input method's candidate alone", () => {
    const { onEnter, field } = renderField();
    fireEvent.keyDown(field, { key: "Enter", isComposing: true });
    fireEvent.keyDown(field, { key: "Enter", keyCode: 229 });

    expect(onEnter).not.toHaveBeenCalled();
  });
});
