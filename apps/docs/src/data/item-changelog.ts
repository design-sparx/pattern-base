import type { Framework } from "@/lib/workbench-params";

/**
 * Per-item changelog: the maintained source behind the "Recent changes"
 * list on every pattern page (see AGENTS.md, "Item changelog"). Keyed by
 * item slug, so blocks and screens can use it too.
 *
 * One entry per user-visible change to an implementation's installed files
 * (the `src/components/<slug>/` folder in each UI library package). Add the entry in the same PR as the
 * change. Entries are not derived from git history: commits carry no
 * per-pattern scope and CI/Netlify clones can be shallow.
 */
export interface ItemChangelogEntry {
  /** A released version heading in CHANGELOG.md, or `unreleased`. */
  version: string;
  /** ISO date (YYYY-MM-DD) of the change. */
  date: string;
  /** One plain-text sentence (no markdown; it renders verbatim). */
  summary: string;
  /** UI libraries whose installed files changed. */
  uiLibraries: readonly Framework[];
}

/** Keyed by item slug (pattern, block or screen); each list is newest first. */
export const itemChangelog: Readonly<
  Record<string, readonly ItemChangelogEntry[]>
> = {
  "open-input": [
    {
      version: "unreleased",
      date: "2026-11-30",
      summary:
        "New optional clearOnSubmit prop (default true) keeps the submitted text in the field when set to false.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "New optional value and onChange props make the field controlled, so a parent can own the text.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "follow-up": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "The chip variant now shows each item's icon, as the list and button variants already did.",
      uiLibraries: ["shadcn"],
    },
  ],
  madlibs: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "The preview shows the [Label] placeholder for a field you have not filled in, instead of leaving a blank.",
      uiLibraries: ["shadcn"],
    },
  ],
  "model-management": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Clicking a model's radio button calls onSelectModel once instead of twice.",
      uiLibraries: ["shadcn"],
    },
  ],
  watermark: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds WatermarkBadge, WatermarkInline and WatermarkBanner parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "incognito-mode": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds IncognitoModeCard, IncognitoModeBanner and IncognitoModeInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  footprints: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds FootprintsTimeline, FootprintsList and FootprintsCompact parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  avatar: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds AvatarInline, AvatarCompact and AvatarCard parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "data-ownership": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        'Adds DataOwnershipList and DataOwnershipTable parts you can use or copy on their own; the variant prop renders the same output as before in Mantine and shadcn/ui. In Ant Design the variant prop is now honoured: variant="table" renders a table instead of the list.',
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "shared-vision": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds SharedVisionBoard and SharedVisionCompact parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "sample-response": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds SampleResponseCard and SampleResponseInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "draft-mode": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds DraftModeList and DraftModeTimeline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  branches: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds BranchesTree and BranchesList parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  randomize: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds RandomizeButton, RandomizeIcon and RandomizeFab parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "initial-cta": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds InitialCtaCentered, InitialCtaCards and InitialCtaMinimal parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  suggestions: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds SuggestionsCard and SuggestionsChip parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  "prompt-details": [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds PromptDetailsCard and PromptDetailsInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  restyle: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds RestylePresets, RestyleGallery and RestyleSlider parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  expand: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds ExpandButton, ExpandAccordion and ExpandInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  summary: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds SummaryCard, SummaryInline and SummaryCollapsible parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  describe: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds DescribePanel and DescribeInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  regenerate: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds RegenerateButton, RegenerateIcon and RegenerateDropdown parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  consent: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds ConsentModal, ConsentInline and ConsentBanner parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  disclosure: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds DisclosureBadge, DisclosureBanner and DisclosureInline parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
  ],
  color: [
    {
      version: "unreleased",
      date: "2026-11-29",
      summary:
        "Adds ColorSwatches, ColorChips and ColorCard parts you can use or copy on their own; the variant prop renders the same output as before.",
      uiLibraries: ["mantine", "antd", "shadcn"],
    },
    {
      version: "unreleased",
      date: "2026-11-28",
      summary:
        "Imports cn from @/lib/utils so the installed folder compiles in a shadcn app without the workspace-only cn package.",
      uiLibraries: ["shadcn"],
    },
  ],
};

export function getItemChangelog(slug: string): readonly ItemChangelogEntry[] {
  return Object.hasOwn(itemChangelog, slug) ? (itemChangelog[slug] ?? []) : [];
}
