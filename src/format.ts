/** Format seconds as `m:ss` (clamps NaN/negatives to 0:00). */
export function formatTimecode(secs: number): string {
  const safe = Number.isFinite(secs) && secs > 0 ? secs : 0;
  const total = Math.floor(safe);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem.toString().padStart(2, "0")}`;
}

/**
 * Derive a clean default .gif filename from the loaded source path
 * (e.g. "C:\clips\demo clip.mp4" -> "demo clip.gif"). Falls back to "export.gif".
 */
export function defaultExportFilename(sourcePath: string | null | undefined): string {
  if (!sourcePath) return "export.gif";
  const base = sourcePath.split(/[\\/]/).pop() ?? "";
  const stem = base.replace(/\.[^.]+$/, "").replace(/[<>:"/\\|?*\x00-\x1f]/g, "").trim();
  return stem ? `${stem}.gif` : "export.gif";
}
