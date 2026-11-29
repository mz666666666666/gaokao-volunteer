const tracks = [
  {
    title: "物理 + 化学 + 生物",
    tag: "理工热门",
    points: ["覆盖绝大多数工科、理学、医学相关专业", "专业选择面最宽，竞争也相对激烈", "适合目标明确的工科/医学方向考生"],
  },
  {
    title: "物理 + 化学 + 地理",
    tag: "工科兼顾",
    points: ["保留主流工科门槛，地理可缓冲学习压力", "部分院校对化学要求高，需提前核对选科要求", "适合想冲工科但不想三门全理的考生"],
  },
  {
    title: "历史 + 政治 + 地理",
    tag: "文史经典",
    points: ["适配法学、教育、外语、新闻等方向", "部分经管专业仍可报考，需看院校具体要求", "适合长于记忆与文字表达的考生"],
  },
  {
    title: "历史 + 政治 + 化学/生物",
    tag: "交叉组合",
    points: ["可兼顾部分医学技术、药学相关专科/本科路径", "专业覆盖面不如物理组，但差异化明显", "填报前务必核对专业组选科要求"],
  },
];

const checklist = [
  "先看目标院校/专业的选科要求，再定组合，避免倒推。",
  "物理类与历史类分开划线、分开投档，位次不可直接横向比较。",
  "「不限选科」不等于好考，热门专业组仍可能分差很高。",
  "中学师资与自身优势学科优先于跟风组合。",
];

export function SubjectGuidePanel() {
  return (
    <section className="panel tool-panel">
      <div className="tool-panel-head">
        <div>
          <h2>新高考选科指南</h2>
          <p>参考常见 3+1+2 / 3+3 思路，结合专业覆盖面做组合选择。</p>
        </div>
      </div>

      <div className="subject-grid">
        {tracks.map((track) => (
          <article key={track.title} className="subject-card">
            <div className="subject-card-top">
              <h3>{track.title}</h3>
              <span>{track.tag}</span>
            </div>
            <ul>
              {track.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="subject-check">
        <h3>选科核对清单</h3>
        <ol>
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
