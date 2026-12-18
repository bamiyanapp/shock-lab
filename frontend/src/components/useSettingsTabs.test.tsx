import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useSettingsTabs } from "./useSettingsTabs";

// 設定タブの横スクロール連動（issue #699の品質観点）。タブ見出しの選択と
// パネルのスクロール位置がずれると、別の設定が見えているのに見出しだけ
// 切り替わるため、goTo・スワイプ・幅変化の3経路を固定する
function Harness() {
  const { scrollerRef, activeIndex, goTo, handleScroll } = useSettingsTabs(3);
  return (
    <div>
      <div ref={scrollerRef} data-testid="scroller" onScroll={handleScroll} />
      <span data-testid="active">{activeIndex}</span>
      <button type="button" onClick={() => goTo(2)}>
        3枚目へ
      </button>
    </div>
  );
}

function setupScroller(width = 300) {
  render(<Harness />);
  const scroller = screen.getByTestId("scroller") as HTMLDivElement;
  let clientWidth = width;
  Object.defineProperty(scroller, "clientWidth", { get: () => clientWidth, configurable: true });
  scroller.scrollTo = vi.fn();
  return {
    scroller,
    setWidth(next: number) {
      clientWidth = next;
    },
  };
}

describe("useSettingsTabs", () => {
  it("goToで選択が変わり、パネル幅×番号の位置へ滑らかにスクロールする", () => {
    const { scroller } = setupScroller();
    fireEvent.click(screen.getByRole("button", { name: "3枚目へ" }));
    expect(screen.getByTestId("active").textContent).toBe("2");
    expect(scroller.scrollTo).toHaveBeenCalledWith({ left: 600, behavior: "smooth" });
  });

  it("スワイプで見えているパネルに合わせて選択が変わる", () => {
    const { scroller } = setupScroller();
    scroller.scrollLeft = 310;
    fireEvent.scroll(scroller);
    expect(screen.getByTestId("active").textContent).toBe("1");
    // 範囲外（最後のパネルより先）では選択を変えない
    scroller.scrollLeft = 5000;
    fireEvent.scroll(scroller);
    expect(screen.getByTestId("active").textContent).toBe("1");
  });

  it("画面幅が変わった直後のスクロールでは選択を変えず、resizeで位置を合わせ直す", () => {
    const { scroller, setWidth } = setupScroller();
    fireEvent.click(screen.getByRole("button", { name: "3枚目へ" }));
    setWidth(200);
    scroller.scrollLeft = 0;
    fireEvent.scroll(scroller);
    expect(screen.getByTestId("active").textContent).toBe("2");
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    expect(scroller.scrollLeft).toBe(400);
  });
});
