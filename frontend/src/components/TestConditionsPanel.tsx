import { useId } from "react";
import { useSimulationStore } from "../store/simulationStore";
import { PARAMETER_RANGES, TERRAIN_TYPES } from "../store/parameterRanges";
import { TERRAIN_LABELS } from "./terrainLabels";
import { SliderRow } from "./SliderRow";
import { TerrainIcon } from "./TerrainIcon";
import { kmhToMs, msToKmh } from "../physics/units";

// 最高速度のスライダーは、km/hで選ぶ（issue #828）。内部の範囲（m/s）と同じ速さの、整数のkm/h。
const SPEED_KMH_MIN = Math.ceil(msToKmh(PARAMETER_RANGES.speed.min));
const SPEED_KMH_MAX = Math.floor(msToKmh(PARAMETER_RANGES.speed.max));

// 路面（アイコンつきのラジオボタン。issue #539）と試験速度の選択（issue #445）。変更すると走行は未開始に戻る（ストアが担う）。
export function TestConditionsPanel() {
  const testConditions = useSimulationStore((state) => state.testConditions);
  const setTestConditions = useSimulationStore((state) => state.setTestConditions);
  const radioGroupId = useId();

  return (
    <div>
      <fieldset className="mb-3">
        <legend className="form-label fs-6">路面</legend>
        <div className="row row-cols-2 g-2">
          {TERRAIN_TYPES.map((terrainType) => (
            <div className="col" key={terrainType}>
              <input
                type="radio"
                className="btn-check"
                name="terrainType"
                id={`${radioGroupId}-${terrainType}`}
                checked={testConditions.terrainType === terrainType}
                onChange={() => setTestConditions({ terrainType })}
              />
              <label
                className="btn btn-outline-secondary w-100 d-flex flex-column align-items-center justify-content-center gap-1 py-2"
                style={{ minHeight: 64 }}
                htmlFor={`${radioGroupId}-${terrainType}`}
              >
                <TerrainIcon terrainType={terrainType} />
                <span className="small">{TERRAIN_LABELS[terrainType]}</span>
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <SliderRow
        label="最高速度"
        unit="km/h"
        min={SPEED_KMH_MIN}
        max={SPEED_KMH_MAX}
        step={1}
        value={Math.round(msToKmh(testConditions.speed))}
        onChange={(kmh) => setTestConditions({ speed: kmhToMs(kmh) })}
      />
    </div>
  );
}
