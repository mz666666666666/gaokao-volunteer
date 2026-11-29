import { useMemo, useState } from "react";
import { examAuthorityRegions } from "../data/examAuthorities";

export function ExamAuthorityPanel() {
  const [active, setActive] = useState("山东");

  const flat = useMemo(
    () => examAuthorityRegions.flatMap((region) => region.provinces),
    [],
  );

  const activeItem = flat.find((item) => item.name === active) ?? flat[0];

  return (
    <section className="panel exam-panel">
      <div className="exam-panel-head">
        <div>
          <h2>全国各省考试院快速链接</h2>
          <p>点击省份名称，直接打开该省考试院官网，了解最新招生政策与志愿填报通知。</p>
        </div>
        <a
          className="exam-open-btn"
          href={activeItem.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          打开 {activeItem.name} 考试院官网 ↗
        </a>
      </div>

      <div className="exam-layout">
        <div className="exam-map-card">
          <p className="exam-map-label">当前选中</p>
          <div className="exam-map-focus">{activeItem.name}</div>
          <p className="exam-map-tip">在右侧列表点击省份即可切换，并跳转官网</p>
          <div className="exam-map-grid">
            {flat.map((item) => (
              <button
                key={item.name}
                type="button"
                className={item.name === active ? "exam-map-chip active" : "exam-map-chip"}
                onClick={() => setActive(item.name)}
                onDoubleClick={() => window.open(item.url, "_blank", "noopener,noreferrer")}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="exam-links-card">
          <h3>快速链接</h3>
          {examAuthorityRegions.map((region) => (
            <div key={region.region} className="exam-region">
              <strong>{region.region}</strong>
              <div className="exam-province-row">
                {region.provinces.map((item) => (
                  <a
                    key={item.name}
                    className={item.name === active ? "exam-link active" : "exam-link"}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActive(item.name)}
                    onFocus={() => setActive(item.name)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
