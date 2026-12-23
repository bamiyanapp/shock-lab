import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RecordsViewer } from "./RecordsViewer";
import { useSimulationStore } from "../store/simulationStore";
import { VEHICLE_PRESETS } from "../store/vehiclePresets";

const truck = VEHICLE_PRESETS.find((preset) => preset.id === "truck")!;

describe("RecordsViewer（issue #764）", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useSimulationStore.getState().reset();
  });

  it("「記録」を押すと、全ての路面が並び、記録の無い路面は「記録なし」で、ボタンが押せない", async () => {
    render(<RecordsViewer />);
    await userEvent.click(screen.getByRole("button", { name: "記録" }));
    const dialog = screen.getByRole("dialog", { name: "路面ごとの最速記録" });
    expect(within(dialog).getAllByRole("listitem")).toHaveLength(6);
    expect(within(dialog).getAllByText("記録なし")).toHaveLength(6);
    for (const button of within(dialog).getAllByRole("button", { name: /の記録の設定で走る/ })) {
      expect(button).toBeDisabled();
    }
  });

  it("記録がある路面は、タイムと設定の要約を出し、「この設定で走る」で設定を読み込んで閉じる", async () => {
    useSimulationStore.setState({
      bestRecords: {
        jumpRamp: {
          elapsedSeconds: 31.46,
          recordedAt: "2026-12-23T00:00:00.000Z",
          vehicle: truck.config,
          testConditions: { terrainType: "jumpRamp", speed: 20 },
        },
      },
    });
    render(<RecordsViewer />);
    await userEvent.click(screen.getByRole("button", { name: "記録" }));
    const dialog = screen.getByRole("dialog", { name: "路面ごとの最速記録" });
    expect(within(dialog).getByText("31.5 秒")).toBeInTheDocument();
    expect(within(dialog).getByText(`${truck.label} / 最高速度 72 km/h`)).toBeInTheDocument();

    await userEvent.click(within(dialog).getByRole("button", { name: "ジャンプ台の記録の設定で走る" }));
    const state = useSimulationStore.getState();
    expect(state.vehicle).toEqual(truck.config);
    expect(state.testConditions).toEqual({ terrainType: "jumpRamp", speed: 20 });
    expect(state.phase).toBe("idle");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("閉じるボタン・Escキーで閉じる", async () => {
    render(<RecordsViewer />);
    await userEvent.click(screen.getByRole("button", { name: "記録" }));
    await userEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "記録" }));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
