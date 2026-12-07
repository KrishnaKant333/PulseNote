export type PresetId = 'standup' | 'bug' | 'adr';

export interface DemoPreset {
  id: PresetId;
  label: string;
  duration: string;
  targetFile: string;
  transcript: string;
  markdown: string;
}

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'standup',
    label: 'Standup Update',
    duration: '00:24',
    targetFile: 'daily/2026-12-07.md',
    transcript:
      'Finished the OAuth PKCE token refresh fix yesterday and merged PR 418. Today I am wiring up the local Whisper quantization benchmark and reviewing the webhook retry queue. Only blocker is waiting on staging Redis credentials from infra.',
    markdown: `## Standup — 2026-12-07

### Done
- Resolved OAuth PKCE token refresh race condition (#418)

### Today
- Run local Whisper quantization benchmark
- Review webhook retry queue backoff thresholds

### Blockers
- Waiting on staging Redis credentials from \`@infra\``,
  },
  {
    id: 'bug',
    label: 'Bug Report',
    duration: '00:34',
    targetFile: 'issues/sync-lock-timeout.md',
    transcript:
      'Seeing a high-severity bug in the vault watcher on macOS 15.2. Renaming a folder with over fifty Markdown files drops the second rename event and leaves a stale dot-git index dot lock. Expected behavior is batching all rename events cleanly. Proposed fix: flush the debouncer before acquiring the git lock.',
    markdown: `## Bug: Stale \`.git/index.lock\` on Bulk Folder Rename

- **Environment:** macOS 15.2 · Vault Watcher
- **Severity:** High (blocks subsequent commits)

### Reproduction
1. Open a vault with >50 Markdown files
2. Rename a top-level folder while background sync is active

### Expected vs. Actual
- **Expected:** Batch all rename events cleanly before committing
- **Actual:** Debouncer drops the secondary event, leaving \`.git/index.lock\`

### Proposed Resolution
- Flush pending debouncer queue before acquiring the git lock`,
  },
  {
    id: 'adr',
    label: 'Architecture Decision',
    duration: '00:41',
    targetFile: 'docs/adr/014-local-sqlite-index.md',
    transcript:
      'Decision record fourteen: replace the in-memory JSON note index with SQLite FTS5. Vaults above ten thousand notes exceed four hundred milliseconds on cold search. We considered Lunr.js, but heap growth was too high. Tradeoff is a native dependency, so follow-up is shipping prebuilt static binaries.',
    markdown: `## ADR-014: SQLite FTS5 for Local Note Indexing

- **Status:** Accepted
- **Date:** 2026-12-07

### Context
Cold-start search across vaults with >10k Markdown files exceeds 400ms using an in-memory JSON index.

### Decision
Adopt SQLite FTS5 trigram tokenization for sub-15ms local queries.

### Alternatives Considered
- **Lunr.js:** Rejected due to excessive JS heap growth on large vaults

### Tradeoffs & Follow-up
- Adds a native dependency; follow-up: ship prebuilt static binaries per target`,
  },
];
