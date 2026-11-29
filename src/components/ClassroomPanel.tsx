const lessons = [
  {
    category: "志愿方略",
    title: "冲稳保怎么排才不浪费分？",
    summary: "冲 20%～30%、稳 40%～50%、保 20%～30% 是常见起点；再按专业组录取分与位次微调。",
  },
  {
    category: "家长必读",
    title: "家长最容易踩的三个坑",
    summary: "只看校名不看专业、只看分数不看位次、把志愿表交给「别人家的经验」——先建立自己的筛选标准。",
  },
  {
    category: "高考高招",
    title: "专业组代码与招生计划怎么读",
    summary: "同一院校不同专业组代码可能对应不同选科与分数带；计划人数变化会直接影响当年投档线。",
  },
  {
    category: "复习备考",
    title: "出分前也能做的准备",
    summary: "先定城市与学科兴趣短名单，出分后只需校准位次与梯度，填报窗口期会从容很多。",
  },
];

const steps = [
  { step: "01", title: "填写档案", desc: "省份、分数、科类、偏好专业与意向地域" },
  { step: "02", title: "生成推荐", desc: "按冲稳保与录取概率查看院校/专业组" },
  { step: "03", title: "查询补强", desc: "院校库、招生计划核对细节与选科要求" },
  { step: "04", title: "整理志愿表", desc: "排序、删改，导出 PDF 备用" },
];

interface ClassroomPanelProps {
  onStartFill?: () => void;
}

export function ClassroomPanel({ onStartFill }: ClassroomPanelProps) {
  return (
    <section className="panel tool-panel">
      <div className="tool-panel-head">
        <div>
          <h2>报考课堂</h2>
          <p>短文快读：从填报步骤到冲稳保策略，帮你建立正确决策框架。</p>
        </div>
        {onStartFill ? (
          <button type="button" className="primary-btn" onClick={onStartFill}>
            开始智能填报
          </button>
        ) : null}
      </div>

      <div className="classroom-steps">
        {steps.map((item) => (
          <article key={item.step} className="classroom-step">
            <strong>{item.step}</strong>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="classroom-lessons">
        {lessons.map((lesson) => (
          <article key={lesson.title} className="classroom-lesson">
            <span>{lesson.category}</span>
            <h3>{lesson.title}</h3>
            <p>{lesson.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
