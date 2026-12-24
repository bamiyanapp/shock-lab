import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SettingsPanels, SettingsTabList } from "./SettingsTabs";
import { useSettingsTabs } from "./useSettingsTabs";
import type { SettingsTab } from "./useSettingsTabs";

const TABS: SettingsTab[] = [
  { id: "a", label: "試験条件", content: <p>パネルA</p> },
  { id: "b", label: "車両", content: <input aria-label="入力B" /> },
];

// 見出し（固定側）とパネル（スクロール側）を、フックで連携させる。Homeと同じ組み立て。
function Harness() {
  const tabs = useSettingsTabs(TABS.length);
  return (
    <div>
      <SettingsTabList tabs={TABS} activeIndex={tabs.activeIndex} onSelect={tabs.goTo} />
      <SettingsPanels tabs={TABS} activeIndex={tabs.activeIndex} scrollerRef={tabs.scrollerRef} onScroll={tabs.handleScroll} />
    </div>
  );
}

describe("設定の切り替え（issue #550）", () => {
  it("2つのタブと、対応する2つのパネルが表示される。最初は先頭のタブが選択されている", () => {
    render(<Harness />);
    expect(screen.getAllByRole("tab")).toHaveLength(2);
    expect(screen.getByRole("tab", { name: "試験条件" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "車両" })).toHaveAttribute("aria-selected", "false");
    expect(screen.getAllByRole("tabpanel", { hidden: true })[0]).toBeInTheDocument();
  });

  it("全てのパネルが常にマウントされている（切り替えても、入力中の状態が消えない）", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("tab", { name: "車両" }));
    const input = screen.getByLabelText("入力B", { selector: "input" });
    await user.type(input, "abc");

    await user.click(screen.getByRole("tab", { name: "試験条件" }));

    expect(screen.getByLabelText("入力B", { selector: "input" })).toHaveValue("abc");
  });

  it("見えていないパネルはinertで、フォーカスや読み上げの対象にならない", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(panels[0]).not.toHaveAttribute("inert");
    expect(panels[1]).toHaveAttribute("inert");
    expect(panels[1]).toHaveAttribute("aria-hidden", "true");

    await user.click(screen.getByRole("tab", { name: "車両" }));
    expect(panels[0]).toHaveAttribute("inert");
    expect(panels[1]).not.toHaveAttribute("inert");
    expect(panels[1]).toHaveAttribute("aria-hidden", "false");
  });

  it("タブを押すと、選択が移り、そのパネルへ横スクロールする", async () => {
    const user = userEvent.setup();
    const scrollTo = vi.fn();
    Element.prototype.scrollTo = scrollTo as unknown as typeof Element.prototype.scrollTo;
    render(<Harness />);

    await user.click(screen.getByRole("tab", { name: "車両" }));

    expect(screen.getByRole("tab", { name: "車両" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "試験条件" })).toHaveAttribute("aria-selected", "false");
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "smooth" }));
  });

  it("スワイプでスクロールが動くと、見えているパネルに合わせて、選択が更新される", () => {
    render(<Harness />);
    const scroller = screen.getByTestId("settings-scroller");
    Object.defineProperty(scroller, "clientWidth", { value: 300, configurable: true });

    scroller.scrollLeft = 300;
    fireEvent.scroll(scroller);

    expect(screen.getByRole("tab", { name: "車両" })).toHaveAttribute("aria-selected", "true");
  });

  it("横スクロールの領域は、ユーザーのスクロール操作を受け付けない（スライダーとの競合を避ける。issue #570）", () => {
    render(<Harness />);
    const scroller = screen.getByTestId("settings-scroller");
    expect(scroller).toHaveStyle({ overflowX: "hidden" });
    expect(scroller).not.toHaveAttribute("tabindex");
  });

  it("画面幅が変わっても、選択中のタブの位置へ合わせ直す（半分ずつ見えない。issue #638）", async () => {
    render(<Harness />);
    const scroller = screen.getByTestId("settings-scroller");
    Object.defineProperty(scroller, "clientWidth", { value: 400, configurable: true });
    await userEvent.click(screen.getByRole("tab", { name: "車両" }));

    // 横画面から縦画面へ戻り、幅が変わる。scrollLeftは古いpxのまま。
    Object.defineProperty(scroller, "clientWidth", { value: 300, configurable: true });
    scroller.scrollLeft = 400;
    fireEvent.scroll(scroller);
    fireEvent(window, new Event("resize"));

    expect(scroller.scrollLeft).toBe(300);
    expect(screen.getByRole("tab", { name: "車両" })).toHaveAttribute("aria-selected", "true");
  });
});
