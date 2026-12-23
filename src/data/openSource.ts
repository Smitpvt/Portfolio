export interface OpenSourceLink {
  label: string;
  href: string;
}

export interface OpenSourceContribution {
  /** Project name as shown on the card */
  project: string;
  repoUrl: string;
  license: string;
  /** One line about what the project is */
  about: string;
  /** Title of the merged change */
  changeTitle: string;
  /** What I did (same wording as the résumé) */
  highlights: string[];
  tech: string[];
  /** Display date and machine-readable merge date */
  date: string;
  dateTime: string;
  /** Main link (merged PR or commit) first, then any supporting links */
  links: OpenSourceLink[];
}

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: "Gateweave Agents",
    repoUrl: "https://github.com/gateweavehq/agents",
    license: "AGPL-3.0",
    about:
      "Open source tool where you assign an issue to an AI agent and get a pull request back.",
    changeTitle: "feat(chat): copy agent replies as Markdown",
    highlights: [
      "Added a “Copy reply” button that copies AI agent replies as Markdown, merged into the main project.",
      "Refactored the copy logic into a reusable React component and added unit and end-to-end tests.",
    ],
    tech: ["React", "TypeScript", "Playwright"],
    date: "Dec 2026",
    dateTime: "2026-12-02",
    links: [
      {
        label: "commit 5d9bd45",
        href: "https://github.com/gateweavehq/agents/commit/5d9bd45e365be1641b3c4540af4373702ea3fa42",
      },
      {
        label: "issue #192",
        href: "https://github.com/gateweavehq/agents/issues/192",
      },
    ],
  },
  {
    project: "ModelDiff",
    repoUrl: "https://github.com/OpenWave-India/modeldiff",
    license: "MIT",
    about:
      "Regression testing tool for local AI models, prompts and settings, by OpenWave India.",
    changeTitle: "Include bounded excerpts in exact mismatch reasons",
    highlights: [
      "Improved mismatch errors in an AI model testing tool by showing short expected and actual text excerpts.",
      "Added tests for mismatches at the start, middle and end of text, and for very long outputs.",
    ],
    tech: ["Python", "pytest"],
    date: "Dec 2026",
    dateTime: "2026-12-19",
    links: [
      {
        label: "PR #52",
        href: "https://github.com/OpenWave-India/modeldiff/pull/52",
      },
    ],
  },
];
