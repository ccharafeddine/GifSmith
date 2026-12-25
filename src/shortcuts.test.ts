import { describe, expect, it } from "vitest";
import { resolveEditorShortcut, resolveGalleryShortcut } from "./shortcuts";

describe("resolveEditorShortcut", () => {
  it("maps plain transport and trim keys", () => {
    expect(resolveEditorShortcut({ key: " " })).toBe("toggle");
    expect(resolveEditorShortcut({ key: "ArrowLeft" })).toBe("stepBack");
    expect(resolveEditorShortcut({ key: "ArrowRight" })).toBe("stepForward");
    expect(resolveEditorShortcut({ key: "i" })).toBe("setIn");
    expect(resolveEditorShortcut({ key: "I" })).toBe("setIn");
    expect(resolveEditorShortcut({ key: "o" })).toBe("setOut");
    expect(resolveEditorShortcut({ key: "O" })).toBe("setOut");
  });

  it("ignores keys when Ctrl, Meta, or Alt is held", () => {
    expect(resolveEditorShortcut({ key: "o", ctrlKey: true })).toBeNull();
    expect(resolveEditorShortcut({ key: "I", ctrlKey: true })).toBeNull();
    expect(resolveEditorShortcut({ key: "ArrowLeft", altKey: true })).toBeNull();
    expect(resolveEditorShortcut({ key: " ", metaKey: true })).toBeNull();
  });

  it("returns null for unbound keys", () => {
    expect(resolveEditorShortcut({ key: "k" })).toBeNull();
  });
});

describe("resolveGalleryShortcut", () => {
  it("maps gallery navigation keys and ignores modifier combos", () => {
    expect(resolveGalleryShortcut({ key: "Escape" })).toBe("close");
    expect(resolveGalleryShortcut({ key: "ArrowLeft" })).toBe("prev");
    expect(resolveGalleryShortcut({ key: "ArrowRight" })).toBe("next");
    expect(resolveGalleryShortcut({ key: "Enter" })).toBe("edit");
    expect(resolveGalleryShortcut({ key: "ArrowLeft", altKey: true })).toBeNull();
    expect(resolveGalleryShortcut({ key: "Enter", ctrlKey: true })).toBeNull();
  });
});
