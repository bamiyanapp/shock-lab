import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useSimulationStore } from "../store/simulationStore";
import { SuspensionPanel } from "./SuspensionPanel";

// サスペンション設定タブ（issue #557・#636）。物理の計算そのものは
// vehicleGeometry・suspensionTheory側で検証済みのため、ここでは
// 理論値・実際の車高の表示と、底付き警告・スライダー反映を固定する
describe("SuspensionPanel", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
  });

  it("固有振動数・減衰比の読み方と実際の車高を表示し、既定値では底付き警告を出さない", () => {
    render(<SuspensionPanel />);
    expect(screen.getByText(/固有振動数: \d+\.\d\d Hz \/ 減衰比 ζ: \d+\.\d\d/)).toBeInTheDocument();
    expect(screen.getByText(/ζが1未満: 揺れが残りやすい/)).toBeInTheDocument();
    expect(screen.getByTestId("static-state")).toHaveTextContent(/実際の車高: \d+\.\d cm（静止時のたわみ: 前\d+\.\d cm・後\d+\.\d cm）/);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    for (const label of ["バネ定数", "ダンパー減衰", "ストローク量", "バネ取り付け位置"]) {
      expect(screen.getByRole("slider", { name: label })).toBeInTheDocument();
    }
  });

  it("バネ定数スライダーを動かすと、ストアの値と表示（kN/m換算）が追随する", () => {
    render(<SuspensionPanel />);
    fireEvent.change(screen.getByRole("slider", { name: "バネ定数" }), { target: { value: "60000" } });
    expect(useSimulationStore.getState().vehicle.suspension.springConstant).toBe(60000);
    expect(screen.getByText("60 kN/m")).toBeInTheDocument();
  });

  it("静止時から底付きになる設定では、走れない旨の警告を出す", () => {
    // 車重最大・バネ最弱・ストローク最短で、たわみがストロークを使い切る
    useSimulationStore.getState().setVehicle({
      body: { ...useSimulationStore.getState().vehicle.body, weightKg: 8000 },
      suspension: { springConstant: 5000, damperCoefficient: 3000, strokeLength: 0.05, mountHeight: 0 },
    });
    render(<SuspensionPanel />);
    expect(screen.getByRole("alert")).toHaveTextContent(/バネがたわみきっていて、走れません/);
  });
});
