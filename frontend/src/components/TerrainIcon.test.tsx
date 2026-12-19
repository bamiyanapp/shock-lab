import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { TerrainIcon } from "./TerrainIcon";
import { TERRAIN_ICON_HEIGHT, TERRAIN_ICON_POINTS, TERRAIN_ICON_WIDTH } from "./terrainIcons";
import type { TerrainType } from "../types/vehicle";

const TERRAIN_TYPES = Object.keys(TERRAIN_ICON_POINTS) as TerrainType[];

describe("TerrainIcon", () => {
  it("全ての路面で、装飾として読み上げ対象外のSVGを描く", () => {
    for (const terrainType of TERRAIN_TYPES) {
      const { container, unmount } = render(<TerrainIcon terrainType={terrainType} />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("focusable", "false");
      expect(svg).toHaveAttribute("data-terrain-icon", terrainType);
      expect(svg).toHaveAttribute("viewBox", `0 0 ${TERRAIN_ICON_WIDTH} ${TERRAIN_ICON_HEIGHT}`);
      unmount();
    }
  });

  it("路面ごとの断面ポリゴンを描き、路面同士で形が重ならない", () => {
    const shapes = new Set<string>();
    for (const terrainType of TERRAIN_TYPES) {
      const { container, unmount } = render(<TerrainIcon terrainType={terrainType} />);
      const points = container.querySelector("polygon")?.getAttribute("points");
      expect(points).toBe(TERRAIN_ICON_POINTS[terrainType]);
      expect(points).toBeTruthy();
      shapes.add(points as string);
      unmount();
    }
    expect(shapes.size).toBe(TERRAIN_TYPES.length);
  });
});
