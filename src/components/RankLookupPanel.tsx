import { useMemo, useState } from "react";
import { provinces } from "../data/universities";
import { useScoreRank } from "../hooks/useScoreRank";
import type { DataSourceMode, StudentProfile } from "../types";

interface RankLookupPanelProps {
  dataSource: DataSourceMode;
  defaultProvince: string;
  defaultSubject: StudentProfile["subjectType"];
  defaultScore: number;
  onApplyToProfile?: (payload: {
    province: string;
    subjectType: StudentProfile["subjectType"];
    score: number;
    rank: number;
  }) => void;
}

export function RankLookupPanel({
  dataSource,
  defaultProvince,
  defaultSubject,
  defaultScore,
  onApplyToProfile,
}: RankLookupPanelProps) {
  const [province, setProvince] = useState(defaultProvince);
  const [subjectType, setSubjectType] = useState<StudentProfile["subjectType"]>(defaultSubject);
  const [score, setScore] = useState(defaultScore);

  const { rank, rankRange, rankSource, loading } = useScoreRank({
    score,
    province,
    subjectType,
    source: dataSource,
  });

  const tip = useMemo(() => {
    if (rank <= 0) return "请输入有效分数后查看位次。";
    if (rank < 5000) return "位次较靠前，冲稳保可适当上探目标院校层次。";
    if (rank < 30000) return "中上分位段，建议拉开冲稳保梯度，兼顾地域与专业。";
    if (rank < 80000) return "中分段更适合“稳保”为主，冲一冲同档高热专业组。";
    return "可优先关注省内及就业导向明确的院校与专业组。";
  }, [rank]);

  return (
    <section className="panel tool-panel">
      <div className="tool-panel-head">
        <div>
          <h2>分数 · 位次查询</h2>
          <p>按省份与科类估算位次，并一键同步到智能填报档案。</p>
        </div>
      </div>

      <div className="rank-lookup-grid">
        <label>
          高考省份
          <select value={province} onChange={(e) => setProvince(e.target.value)}>
            {provinces.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          科类
          <select
            value={subjectType}
            onChange={(e) => setSubjectType(e.target.value as StudentProfile["subjectType"])}
          >
            <option value="物理类">物理类</option>
            <option value="历史类">历史类</option>
            <option value="综合">综合</option>
          </select>
        </label>
        <label>
          高考分数
          <input
            type="number"
            min={0}
            max={750}
            value={score}
            onChange={(e) => setScore(Number(e.target.value) || 0)}
          />
        </label>
      </div>

      <div className="rank-result-card">
        <div>
          <strong>{loading ? "计算中..." : rank || "—"}</strong>
          <span>预估位次</span>
        </div>
        <div>
          <strong>{rankRange || "—"}</strong>
          <span>位次区间</span>
        </div>
        <div>
          <strong>{rankSource === "api" ? "接口" : "本地表"}</strong>
          <span>数据来源</span>
        </div>
      </div>

      <p className="rank-tip">{tip}</p>

      {onApplyToProfile ? (
        <div className="tool-actions">
          <button
            type="button"
            className="primary-btn"
            disabled={!rank}
            onClick={() =>
              onApplyToProfile({
                province,
                subjectType,
                score,
                rank,
              })
            }
          >
            同步到智能填报
          </button>
        </div>
      ) : null}
    </section>
  );
}
