export interface KeyEventLike {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
}

export type EditorAction = "toggle" | "stepBack" | "stepForward" | "setIn" | "setOut";
export type GalleryAction = "close" | "prev" | "next" | "edit";

function hasModifier(e: KeyEventLike): boolean {
  return Boolean(e.ctrlKey || e.metaKey || e.altKey);
}

export function resolveEditorShortcut(e: KeyEventLike): EditorAction | null {
  if (hasModifier(e)) return null;
  switch (e.key) {
    case " ":
      return "toggle";
    case "ArrowLeft":
      return "stepBack";
    case "ArrowRight":
      return "stepForward";
    case "i":
    case "I":
      return "setIn";
    case "o":
    case "O":
      return "setOut";
    default:
      return null;
  }
}

export function resolveGalleryShortcut(e: KeyEventLike): GalleryAction | null {
  if (e.key === "Escape") return "close";
  if (hasModifier(e)) return null;
  switch (e.key) {
    case "ArrowLeft":
      return "prev";
    case "ArrowRight":
      return "next";
    case "Enter":
      return "edit";
    default:
      return null;
  }
}
