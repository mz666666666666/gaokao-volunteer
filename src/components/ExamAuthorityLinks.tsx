import { useState } from "react";
import { examAuthorityRegions } from "../data/examAuthorities";

export function ExamAuthorityLinks() {
  const [activeProvince, setActiveProvince] = useState("湖北");

  return (
    <section className="exam-authority">
      <div className="exam-authority-head">
        <h3>全国各省考试院快速链接</h3>
        <p>点击省份名称，直接打开该省考试院官网，查阅官方最新政策与通知。</p>
      </div>

      <div className="exam-authority-body">
        <div className="exam-map-card" aria-hidden="true">
          <div className="exam-map-glow" />
          <p className="exam-map-label">当前关注</p>
          <strong className="exam-map-province">{activeProvince}</strong>
          <p className="exam-map-tip">点击右侧省份即可跳转官网</p>
        </div>

        <div className="exam-link-panel">
          <h4>快速链接</h4>
          {examAuthorityRegions.map((group) => (
            <div key={group.region} className="exam-region">
              <span className="exam-region-name">{group.region}</span>
              <div className="exam-region-links">
                {group.items.map((item) => (
                  <a
                    key={item.province}
                    className={
                      activeProvince === item.province
                        ? "exam-province-link active"
                        : "exam-province-link"
                    }
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActiveProvince(item.province)}
                    onFocus={() => setActiveProvince(item.province)}
                  >
                    {item.province}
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
