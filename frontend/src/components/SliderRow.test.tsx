import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SliderRow } from "./SliderRow";

// issue #44項目1: スライダーの数値変更が表示に反映されないという体感の回帰防止。
// issue #518: 右側の数値に単位を付け、表示倍率（kN/m・cm等）で見せる。
describe("SliderRow", () => {
  it("値と単位を右側に表示し、aria-valuetextにも同じ文言を出す", () => {
    render(<SliderRow label="車重" min={500} max={8000} step={10} value={1500} unit="kg" onChange={() => undefined} />);
    expect(screen.getByText("1500 kg")).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "車重" })).toHaveAttribute("aria-valuetext", "1500 kg");
  });

  it("スライダーを動かすと、新しい値をonChangeへ渡す", () => {
    const onChange = vi.fn();
    render(<SliderRow label="車重" min={500} max={8000} step={10} value={1500} unit="kg" onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider", { name: "車重" }), { target: { value: "2000" } });
    expect(onChange).toHaveBeenCalledWith(2000);
  });

  it("valueが変わると表示も追従する（親の再描画）", () => {
    const { rerender } = render(
      <SliderRow label="車重" min={500} max={8000} step={10} value={1500} unit="kg" onChange={() => undefined} />
    );
    rerender(<SliderRow label="車重" min={500} max={8000} step={10} value={2000} unit="kg" onChange={() => undefined} />);
    expect(screen.getByText("2000 kg")).toBeInTheDocument();
    expect(screen.queryByText("1500 kg")).not.toBeInTheDocument();
  });

  it("displayScaleで表示だけを換算し、浮動小数点の誤差を出さない", () => {
    // 内部値0.35mをcm表示（×100）にすると35.00000000000001になるため、丸めて35と出す
    render(
      <SliderRow label="ストローク量" min={0.05} max={0.5} step={0.01} value={0.35} unit="cm" displayScale={100} onChange={() => undefined} />
    );
    expect(screen.getByText("35 cm")).toBeInTheDocument();
  });

  it("単位が無ければ数値だけを表示する", () => {
    render(<SliderRow label="扁平率" min={30} max={80} step={5} value={55} onChange={() => undefined} />);
    expect(screen.getByText("55")).toBeInTheDocument();
  });
});
