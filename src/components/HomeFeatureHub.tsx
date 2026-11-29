export type HubTarget =
  | { page: "fill"; tab?: "profile" | "match" | "search" | "plans" | "list" }
  | { page: "majors" | "rank" | "subject" | "classroom" | "home" };

interface HomeFeatureHubProps {
  onNavigate: (target: HubTarget) => void;
}

const primaryActions = [
  {
    title: "智能填报",
    desc: "分数 + 偏好 → 冲稳保个性化方案",
    tone: "orange",
    target: { page: "fill", tab: "match" } as HubTarget,
  },
  {
    title: "升学规划",
    desc: "学科 · 专业 · 行业 · 职业路径参考",
    tone: "slate",
    target: { page: "subject" } as HubTarget,
  },
];

const toolCards = [
  {
    title: "院校查询",
    desc: "层次、地域、关键词快速找校",
    icon: "校",
    target: { page: "fill", tab: "search" } as HubTarget,
  },
  {
    title: "专业库",
    desc: "本科门类 + 专科专业一站浏览",
    icon: "专",
    target: { page: "majors" } as HubTarget,
  },
  {
    title: "位次查询",
    desc: "分数换算位次，辅助梯度定位",
    icon: "位",
    target: { page: "rank" } as HubTarget,
  },
  {
    title: "招生计划",
    desc: "专业组代码与计划人数参考",
    icon: "计",
    target: { page: "fill", tab: "plans" } as HubTarget,
  },
  {
    title: "新高考选科",
    desc: "物理/历史组合与选科要求提示",
    icon: "科",
    target: { page: "subject" } as HubTarget,
  },
  {
    title: "报考课堂",
    desc: "填报步骤、冲稳保与家长必读",
    icon: "课",
    target: { page: "classroom" } as HubTarget,
  },
];

export function HomeFeatureHub({ onNavigate }: HomeFeatureHubProps) {
  return (
    <section className="panel hub-panel">
      <div className="hub-head">
        <div>
          <h2>功能导航</h2>
          <p>升学规划 · 智能匹配 · 院校与专业库，一站完成志愿决策。</p>
        </div>
        <p className="hub-announce">
          2026 智能填报已开放：不限分数查询次数，登录后即可使用冲稳保推荐。
        </p>
      </div>

      <div className="hub-layout">
        <div className="hub-primary">
          {primaryActions.map((item) => (
            <button
              key={item.title}
              type="button"
              className={`hub-primary-card hub-${item.tone}`}
              onClick={() => onNavigate(item.target)}
            >
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
            </button>
          ))}
        </div>

        <div className="hub-tools">
          {toolCards.map((item) => (
            <button
              key={item.title}
              type="button"
              className="hub-tool-card"
              onClick={() => onNavigate(item.target)}
            >
              <span className="hub-tool-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="hub-tool-copy">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
