import { lazy, Suspense, useMemo, useState } from "react";
import { examAuthorityRegions } from "../data/examAuthorities";

const ChinaMap = lazy(() =>
  import("./ChinaMap").then((module) => ({ default: module.ChinaMap })),
);

export function ExamAuthorityPanel() {
  const [active, setActive] = useState("山东");

  const flat = useMemo(
    () => examAuthorityRegions.flatMap((region) => region.provinces),
    [],
  );

  const activeItem = flat.find((item) => item.name === active) ?? flat[0];

  const openProvince = (name: string) => {
    const item = flat.find((entry) => entry.name === name);
    if (item) {
      window.open(item.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="panel exam-panel">
      <div className="exam-panel-head">
        <div>
          <h2>全国各省考试院快速链接</h2>
          <p>各省、直辖市、自治区考试院连接快速通道，了解官方最新政策发布！</p>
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
          <Suspense fallback={<div className="exam-map-loading">地图加载中...</div>}>
            <ChinaMap
              active={active}
              onSelect={setActive}
              onOpen={openProvince}
            />
          </Suspense>
          <p className="exam-map-tip">点击地图上的省份，直接进入该省考试院官网</p>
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
