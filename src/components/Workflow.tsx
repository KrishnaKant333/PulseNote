const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Capture',
    description: 'Record technical thoughts without interrupting your workflow.',
  },
  {
    step: '02',
    title: 'Structure',
    description: 'Turn spoken updates into clean, structured Markdown.',
  },
  {
    step: '03',
    title: 'Sync',
    description: 'Export notes to your local workspace, Git or Obsidian.',
  },
];

export function Workflow() {
  return (
    <section
      id="workflow"
      className="section"
      aria-labelledby="workflow-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Workflow</span>
          <h2 id="workflow-heading" className="section-title">
            Three steps from voice to version control
          </h2>
          <p className="section-subtitle">
            Built to stay out of your way during deep work and code reviews.
          </p>
        </div>

        <ol className="workflow-grid">
          {WORKFLOW_STEPS.map((item, index) => (
            <li key={item.step} className="workflow-card">
              <div className="workflow-step-head">
                <span className="workflow-step-num">{item.step}</span>
                {index <= WORKFLOW_STEPS.length - 1 && (
                  <span className="workflow-connector" aria-hidden="true" />
                )}
              </div>
              <h3 className="workflow-title">{item.title}</h3>
              <p className="workflow-body">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
