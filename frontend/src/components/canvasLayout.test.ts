import { describe, expect, it } from "vitest";
import { getCanvasStyle } from "./canvasLayout";

describe("getCanvasStyle", () => {
  it("フルスクリーンでない間（待機中・縦画面の再生中）は、画面幅に収め、高さを画面の40%までに抑える", () => {
    expect(getCanvasStyle(false)).toMatchObject({ maxWidth: "100%", height: "auto", maxHeight: expect.stringContaining("0.4") });
  });

  it("フルスクリーン（横画面の再生中）は、画面内いっぱいに収め、回転させない", () => {
    const style = getCanvasStyle(true);
    expect(style).toMatchObject({ maxWidth: "100vw", maxHeight: "100vh" });
    expect(style.transform).toBeUndefined();
  });
});
