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
    duration: '00:31',
    targetFile: 'issues/sync-lock-timeout.md',
    transcript:
      'Seeing a bug in the Obsidian vault watcher on macOS Sequoia. When a user renames a folder with more than fifty Markdown files, the debouncer drops the second rename event and leaves a stale git lockfile in dot-git index dot lock.',
    markdown: `## Bug: Stale \`.git/index.lock\` on Bulk Folder Rename

- **Environment:** macOS 15.2 · PulseNote v2.4.1
- **Severity:** High (blocks subsequent auto-commits)

### Reproduction
1. Open a vault with >50 Markdown files
2. Rename a top-level folder while background sync is active

### Observed Behavior
Debouncer drops the secondary rename event, leaving \`.git/index.lock\` orphaned.`,
  },
  {
    id: 'adr',
    label: 'Architecture Decision',
    duration: '00:38',
    targetFile: 'docs/adr/014-local-sqlite-index.md',
    transcript:
      'Decision record fourteen: replace the in-memory JSON note index with SQLite FTS5. Context is that vaults above ten thousand notes take over four hundred milliseconds to search on cold start. Tradeoff is adding a native binary dependency, which we mitigate via prebuilt static libs.',
    markdown: `## ADR-014: SQLite FTS5 for Local Note Indexing

- **Status:** Accepted
- **Date:** 2026-12-07

### Context
Cold-start search across vaults with >10k Markdown files exceeds 400ms using an in-memory JSON index.

### Decision
Adopt SQLite with FTS5 trigram tokenization for sub-15ms local queries.

### Tradeoffs
- Adds a native dependency, mitigated via prebuilt static binaries per target.`,
  },
];
