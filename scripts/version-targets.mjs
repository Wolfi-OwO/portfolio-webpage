// The one list of files that record the version, shared by set-version and check-version-sync.
export const PACKAGES = [
  "application/package.json",
  "application/client/package.json",
  "application/server/package.json",
  "application/jobs/package.json",
];
// Each lockfile: its top-level version plus the workspace entries inside it ('' is the root package).
export const LOCKS = [
  { file: "application/package-lock.json", entries: ["", "client", "server"] },
  { file: "application/jobs/package-lock.json", entries: [""] },
];
