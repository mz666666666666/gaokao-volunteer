import { useMemo, useState } from "react";
import {
  undergraduateMajorCategories,
  vocationalMajorOptions,
} from "../data/majors";

interface MajorBrowserPanelProps {
  selectedMajors: string[];
  onToggleMajor: (major: string) => void;
  onGoFill?: () => void;
}

type Mode = "本科" | "专科";

export function MajorBrowserPanel({
  selectedMajors,
  onToggleMajor,
  onGoFill,
}: MajorBrowserPanelProps) {
  const categories = useMemo(() => Object.keys(undergraduateMajorCategories), []);
  const [mode, setMode] = useState<Mode>("本科");
  const [category, setCategory] = useState(categories[0] ?? "工学");
  const [keyword, setKeyword] = useState("");

  const list = useMemo(() => {
    const source =
      mode === "本科"
        ? undergraduateMajorCategories[category] ?? []
        : vocationalMajorOptions;
    const q = keyword.trim().toLowerCase();
    if (!q) return source;
    return source.filter((item) => item.toLowerCase().includes(q));
  }, [mode, category, keyword]);

  return (
    <section className="panel tool-panel">
      <div className="tool-panel-head">
        <div>
          <h2>专业库</h2>
          <p>按学科门类浏览本科专业，或检索专科专业，点选加入填报偏好。</p>
        </div>
        {onGoFill ? (
          <button type="button" className="ghost-btn" onClick={onGoFill}>
            去智能填报 →
          </button>
        ) : null}
      </div>

      <div className="major-browser-toolbar">
        <div className="segment">
          {(["本科", "专科"] as Mode[]).map((item) => (
            <button
              key={item}
              type="button"
              className={mode === item ? "active" : ""}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <input
          className="major-browser-search"
          placeholder="搜索专业名称..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {mode === "本科" ? (
        <div className="major-category-row">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <p className="major-browser-meta">
        共 {list.length} 个专业 · 已选偏好 {selectedMajors.length} 个
      </p>

      <div className="major-browser-grid">
        {list.map((major) => {
          const active = selectedMajors.includes(major);
          return (
            <button
              key={major}
              type="button"
              className={`major-browser-item ${active ? "active" : ""}`}
              onClick={() => onToggleMajor(major)}
            >
              {major}
              <span>{active ? "已选" : "选择"}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
