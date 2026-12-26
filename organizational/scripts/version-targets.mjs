// The one list of files that record the version, shared by set-version and check-version-sync.
export const PACKAGES = [
  "package.json",
  "application/package.json",
  "application/client/package.json",
  "jobs/package.json",
];
// Each lockfile: its top-level version plus the workspace entries inside it ('' is the root package).
export const LOCKS = [
  { file: "package-lock.json", entries: ["", "application", "application/client"] },
  { file: "jobs/package-lock.json", entries: [""] },
];
