import { useState } from 'react';
import { DEMO_PRESETS, type PresetId } from '../data/demoPresets';
import { useClipboard } from '../hooks/useClipboard';

export function ProductDemo() {
  const [activeId, setActiveId] = useState<PresetId>('standup');
  const { copied, copy } = useClipboard();

  const activePreset =
    DEMO_PRESETS.find((preset) => preset.id === activeId) ?? DEMO_PRESETS[0];

  return (
    <section id="demo" className="section" aria-labelledby="demo-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Preview</span>
          <h2 id="demo-heading" className="section-title">
            Voice transcript to structured Markdown
          </h2>
          <p className="section-subtitle">
            Switch note modes to inspect how PulseNote formats spoken updates
            into deterministic Markdown files.
          </p>
        </div>

        <div className="demo-shell">
          <div className="demo-toolbar">
            <div className="demo-tabs" role="tablist" aria-label="Note modes">
              {DEMO_PRESETS.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    id={`tab-${preset.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${preset.id}`}
                    className="demo-tab"
                    onClick={() => setActiveId(preset.id)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => void copy(activePreset.markdown)}
            >
              {copied ? 'Copied!' : 'Copy Markdown'}
            </button>
          </div>

          <div
            id={`panel-${activePreset.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePreset.id}`}
            className="demo-panes"
          >
            <div className="demo-pane">
              <div className="demo-pane-label">
                <span>
                  <span className="recording-dot" aria-hidden="true" />
                  Audio Transcript
                </span>
                <span>{activePreset.duration}</span>
              </div>
              <p className="demo-transcript">{activePreset.transcript}</p>
            </div>

            <div className="demo-pane">
              <div className="demo-pane-label">
                <span>Markdown Output</span>
                <span>{activePreset.targetFile}</span>
              </div>
              <pre className="demo-markdown">
                <code>{activePreset.markdown}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
