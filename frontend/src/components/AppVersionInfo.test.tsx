import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppVersionInfo } from "./AppVersionInfo";

// formatBuildTimeはdev-standardsへのsymlink共有物のため、表示形式だけを
// モックで固定し、ここではバージョン・更新日時の組み立てを見る
vi.mock("./formatBuildTime.js", () => ({
  default: (iso: string) => `整形済み:${iso}`,
}));

// トップページ必須表示項目（バージョン・更新日時）。値はviteのdefineで
// 埋め込まれるため、テストでも同じ定数を参照して表示を固定する
describe("AppVersionInfo", () => {
  it("バージョンと、整形した更新日時を表示する", () => {
    render(<AppVersionInfo />);
    const expected = __APP_BUILD_TIME__
      ? `v${__APP_VERSION__}（更新日時: 整形済み:${__APP_BUILD_TIME__}）`
      : `v${__APP_VERSION__}`;
    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it("小さめの二次色テキストとして表示する", () => {
    const { container } = render(<AppVersionInfo />);
    const paragraph = container.querySelector("p");
    expect(paragraph).toHaveClass("text-body-secondary");
    expect(paragraph?.style.fontSize).toBe("12px");
    expect(paragraph?.style.margin).toBe("0px");
  });
});
