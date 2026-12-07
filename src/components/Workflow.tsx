const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Capture',
    description:
      'Trigger the global hotkey from your editor or terminal. Audio is transcribed locally via quantized Whisper models.',
  },
  {
    step: '02',
    title: 'Structure',
    description:
      'Apply deterministic templates—Standup, Bug Report, or ADR—to convert freeform speech into headings, lists, and frontmatter.',
  },
  {
    step: '03',
    title: 'Sync to Git / Obsidian',
    description:
      'Write plain .md files directly into your local Obsidian vault or commit them to a docs branch automatically.',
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

        <div className="grid-3">
          {WORKFLOW_STEPS.map((item) => (
            <article key={item.step} className="surface-card">
              <span className="card-index">{item.step}</span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-body">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
