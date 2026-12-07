import { AlertCircle, Check, Copy } from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { DEMO_PRESETS, type PresetId } from '../data/demoPresets';
import { useClipboard } from '../hooks/useClipboard';

export function ProductDemo() {
  const [activeId, setActiveId] = useState<PresetId>('standup');
  const { status, error, copy, reset } = useClipboard();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activePreset =
    DEMO_PRESETS.find((preset) => preset.id === activeId) ?? DEMO_PRESETS[0];

  const selectPreset = (id: PresetId) => {
    if (id !== activeId) {
      reset();
      setActiveId(id);
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % DEMO_PRESETS.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + DEMO_PRESETS.length) % DEMO_PRESETS.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = DEMO_PRESETS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextPreset = DEMO_PRESETS[nextIndex];
    if (nextPreset) {
      selectPreset(nextPreset.id);
      const nextTab = tabRefs.current[nextIndex];
      nextTab?.focus();
      nextTab?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
      });
    }
  };

  const copyLabel =
    status === 'copied'
      ? 'Copied!'
      : status === 'error'
        ? 'Copy Failed'
        : 'Copy Markdown';

  return (
    <section id="demo" className="section" aria-labelledby="demo-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Preview</span>
          <h2 id="demo-heading" className="section-title">
            Voice transcript to structured Markdown
          </h2>
          <p className="section-subtitle">
            Switch note modes to inspect how simulated spoken updates map to
            structured Markdown output.
          </p>
        </div>

        <div className="demo-shell">
          <div className="demo-toolbar">
            <div className="demo-tabs" role="tablist" aria-label="Note modes">
              {DEMO_PRESETS.map((preset, index) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${preset.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${preset.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className="demo-tab"
                    onClick={() => selectPreset(preset.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`btn btn-secondary demo-copy-btn${
                status === 'copied'
                  ? ' demo-copy-btn--copied'
                  : status === 'error'
                    ? ' demo-copy-btn--error'
                    : ''
              }`}
              aria-label={`Copy ${activePreset.label} Markdown to clipboard`}
              onClick={() => void copy(activePreset.markdown)}
            >
              {status === 'copied' ? (
                <Check size={15} strokeWidth={2} aria-hidden="true" />
              ) : status === 'error' ? (
                <AlertCircle size={15} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={15} strokeWidth={2} aria-hidden="true" />
              )}
              <span>{copyLabel}</span>
            </button>
          </div>

          <div
            role="status"
            aria-live="polite"
            className={error ? 'demo-error-banner' : 'sr-only'}
          >
            {status === 'copied'
              ? `${activePreset.label} Markdown copied to clipboard.`
              : error ?? ''}
          </div>

          <div
            id={`panel-${activePreset.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePreset.id}`}
            className="demo-panes"
          >
            <div className="demo-pane demo-pane--transcript">
              <div className="demo-pane-label">
                <span className="demo-pane-heading">
                  <span className="recording-dot" aria-hidden="true" />
                  Simulated Audio Transcript
                </span>
                <span className="demo-meta-tag">{activePreset.duration}</span>
              </div>
              <p className="demo-transcript">{activePreset.transcript}</p>
            </div>

            <div className="demo-pane demo-pane--markdown">
              <div className="demo-pane-label">
                <span className="demo-pane-heading">Markdown Output</span>
                <span className="demo-meta-tag">{activePreset.targetFile}</span>
              </div>
              <pre className="demo-markdown">
                <code>{activePreset.markdown}</code>
              </pre>
            </div>
          </div>

          <div className="demo-footer">
            <span>Simulated client-side preset · Plain CommonMark (.md)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
