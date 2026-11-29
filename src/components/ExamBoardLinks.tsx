import { useMemo, useState } from "react";
import { allExamBoards, examBoardRegions } from "../data/examBoards";

export function ExamBoardLinks() {
  const [activeProvince, setActiveProvince] = useState("湖北");

  const activeBoard = useMemo(
    () => allExamBoards.find((item) => item.province === activeProvince) ?? allExamBoards[0],
    [activeProvince],
  );

  return (
    <section className="exam-board-panel panel">
      <div className="exam-board-head">
        <div>
          <h2>全国各省考试院快速链接</h2>
          <p>点击省份即可进入该省教育考试院官网，查看官方政策与最新通知</p>
        </div>
        <a
          className="exam-board-open"
          href={activeBoard.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          打开 {activeBoard.province}考试院 ↗
        </a>
      </div>

      <div className="exam-board-layout">
        <div className="exam-board-map">
          <p className="exam-board-map-title">选择省份</p>
          <div className="exam-province-grid">
            {allExamBoards.map((item) => (
              <button
                key={item.province}
                type="button"
                className={
                  activeProvince === item.province
                    ? "exam-province-chip active"
                    : "exam-province-chip"
                }
                onClick={() => {
                  setActiveProvince(item.province);
                  window.open(item.url, "_blank", "noopener,noreferrer");
                }}
                title={`打开 ${item.name}`}
              >
                {item.province}
              </button>
            ))}
          </div>
          <p className="exam-board-tip">
            当前：<strong>{activeBoard.province}</strong> · {activeBoard.name}
          </p>
        </div>

        <div className="exam-board-links">
          <h3>快速链接</h3>
          <div className="exam-region-list">
            {examBoardRegions.map((region) => (
              <div key={region.region} className="exam-region-block">
                <h4>{region.region}</h4>
                <div className="exam-region-items">
                  {region.items.map((item) => (
                    <a
                      key={item.province}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        activeProvince === item.province
                          ? "exam-link active"
                          : "exam-link"
                      }
                      onMouseEnter={() => setActiveProvince(item.province)}
                    >
                      {item.province}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
