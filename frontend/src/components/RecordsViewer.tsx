import { useEffect, useState } from "react";
import { useSimulationStore } from "../store/simulationStore";
import { TERRAIN_TYPES } from "../store/parameterRanges";
import { TERRAIN_LABELS } from "./terrainLabels";
import { summarizeRecordSetting } from "./recordSummary";

const TAP_TARGET_STYLE = { minHeight: 44 } as const;

/**
 * 路面ごとの最速記録の一覧（ダイアログ）と、それを開くボタン（issue #764）。
 * 各行の「この設定で走る」で、記録した車両の設定・試験条件を読み込み、走行を未開始へ戻す。
 */
export function RecordsViewer() {
  const bestRecords = useSimulationStore((state) => state.bestRecords);
  const applyBestRecord = useSimulationStore((state) => state.applyBestRecord);
  const [open, setOpen] = useState(false);

  // モーダル表示中はEscキーでも閉じられるようにする（ResultViewerと同じ）。
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <>
      <button type="button" className="btn btn-outline-secondary" onClick={() => setOpen(true)}>
        記録
      </button>
      {open && (
        <>
          <div className="modal d-block show" tabIndex={-1} role="dialog" aria-modal="true" aria-label="路面ごとの最速記録">
            <div className="modal-dialog modal-dialog-scrollable modal-fullscreen-sm-down">
              <div className="modal-content">
                <div className="modal-header">
                  <h2 className="modal-title h5">路面ごとの最速記録</h2>
                  <button type="button" className="btn-close" aria-label="閉じる" onClick={() => setOpen(false)} />
                </div>
                <div className="modal-body">
                  <p className="text-body-secondary small">
                    ゴールした走行の最速タイムです。この端末にだけ保存されます。
                  </p>
                  <ul className="list-group">
                    {TERRAIN_TYPES.map((terrainType) => {
                      const record = bestRecords[terrainType];
                      return (
                        <li key={terrainType} className="list-group-item d-flex align-items-center gap-2">
                          <div className="flex-grow-1">
                            <div className="fw-bold">{TERRAIN_LABELS[terrainType]}</div>
                            {record ? (
                              <>
                                <div>{record.elapsedSeconds.toFixed(1)} 秒</div>
                                <div className="text-body-secondary small">{summarizeRecordSetting(record)}</div>
                              </>
                            ) : (
                              <div className="text-body-secondary">記録なし</div>
                            )}
                          </div>
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={TAP_TARGET_STYLE}
                            disabled={!record}
                            aria-label={`${TERRAIN_LABELS[terrainType]}の記録の設定で走る`}
                            onClick={() => {
                              applyBestRecord(terrainType);
                              setOpen(false);
                            }}
                          >
                            この設定で走る
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show" onClick={() => setOpen(false)} />
        </>
      )}
    </>
  );
}
