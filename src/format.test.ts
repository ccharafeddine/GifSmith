import { describe, expect, it } from "vitest";
import { formatTimecode, defaultExportFilename } from "./format";

describe("formatTimecode", () => {
  it("formats minutes and zero-padded seconds", () => {
    expect(formatTimecode(0)).toBe("0:00");
    expect(formatTimecode(5)).toBe("0:05");
    expect(formatTimecode(65)).toBe("1:05");
    expect(formatTimecode(600)).toBe("10:00");
  });

  it("floors fractional seconds", () => {
    expect(formatTimecode(59.99)).toBe("0:59");
  });

  it("clamps NaN, infinities, and negatives to 0:00", () => {
    for (const v of [Number.NaN, -3, Number.POSITIVE_INFINITY, -Infinity]) {
      expect(formatTimecode(v)).toBe("0:00");
    }
  });
});

describe("defaultExportFilename", () => {
  it("derives a .gif name from Windows and POSIX paths", () => {
    expect(defaultExportFilename("C:\\Users\\joe\\demo.mp4")).toBe("demo.gif");
    expect(defaultExportFilename("/tmp/my.cool.clip.mov")).toBe("my.cool.clip.gif");
  });

  it("strips invalid filename characters and falls back to export.gif", () => {
    expect(defaultExportFilename("clip:01?.mp4")).toBe("clip01.gif");
    expect(defaultExportFilename(null)).toBe("export.gif");
    expect(defaultExportFilename("")).toBe("export.gif");
    expect(defaultExportFilename("   .mp4")).toBe("export.gif");
  });
});
