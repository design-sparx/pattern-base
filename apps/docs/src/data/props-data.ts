export interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export const propsData: Record<string, PropDefinition[]> = {
  "open-input": [
    {
      name: "placeholder",
      type: "string",
      default: "undefined",
      description: "Placeholder text for the input field",
    },
    {
      name: "value",
      type: "string",
      default: "undefined",
      description:
        "Makes the field controlled. Leave unset for the field to keep its own text",
    },
    {
      name: "onChange",
      type: "(value: string) => void",
      default: "undefined",
      description:
        'Called with the new text on every edit, and with "" after a submit',
    },
    {
      name: "onSubmit",
      type: "(prompt: string) => void",
      description: "Callback fired when the user submits a prompt",
    },
    {
      name: "isLoading",
      type: "boolean",
      default: "false",
      description: "Whether the input is in a loading/disabled state",
    },
    {
      name: "suggestions",
      type: "string[]",
      default: "undefined",
      description: "Optional autocomplete suggestion strings",
    },
    {
      name: "multiModal",
      type: "boolean",
      default: "false",
      description: "Enable file/image attachment support",
    },
    {
      name: "acceptedFileTypes",
      type: "string[]",
      default: "undefined",
      description: "MIME types accepted for file uploads (requires multiModal)",
    },
    {
      name: "maxLength",
      type: "number",
      default: "undefined",
      description: "Maximum character length for the prompt input",
    },
  ],

  suggestions: [
    {
      name: "suggestions",
      type: "StarterPrompt[]",
      description:
        "Array of starter prompts with id, title, description, prompt, category, and icon",
    },
    {
      name: "onSelect",
      type: "(prompt: StarterPrompt) => void",
      description: "Callback fired when a suggestion is selected",
    },
    {
      name: "columns",
      type: "2 | 3 | 4",
      default: "2",
      description: "Number of columns in the suggestion grid",
    },
    {
      name: "variant",
      type: '"chip" | "card"',
      default: '"chip"',
      description: "Visual style — chip for compact, card for detailed",
    },
  ],

  "parameter-control": [
    {
      name: "parameters",
      type: "ParameterControlItem[]",
      description:
        "Array of parameter definitions with id, label, type (slider | toggle | select | matrix), value, min, max, step, options, description",
    },
    {
      name: "onChange",
      type: "(id: string, value: unknown) => void",
      description:
        "Callback fired when a parameter value changes, with the parameter id and new value",
    },
    {
      name: "title",
      type: "string",
      default: "undefined",
      description: "Optional heading above the parameter controls",
    },
    {
      name: "layout",
      type: '"vertical" | "horizontal"',
      default: '"vertical"',
      description: "Layout direction for the controls",
    },
  ],

  "preset-styles": [
    {
      name: "presets",
      type: "PresetStyle[]",
      description:
        "Array of presets with id, label, optional description/icon, and values object",
    },
    {
      name: "selectedPresetId",
      type: "string",
      default: "undefined",
      description: "ID of the currently active preset",
    },
    {
      name: "onApplyPreset",
      type: "(presetId: string, values: Record<string, unknown>) => void",
      description:
        "Callback fired when a preset is selected, including its id and values",
    },
    {
      name: "title",
      type: "string",
      default: '"Preset Styles"',
      description: "Optional heading for the preset control",
    },
    {
      name: "variant",
      type: '"buttons" | "cards"',
      default: '"buttons"',
      description: "Display style for showing preset options",
    },
  ],

  "prompt-enhancer": [
    {
      name: "prompt",
      type: "string",
      description: "Original user prompt before enhancement",
    },
    {
      name: "enhancedPrompt",
      type: "string",
      default: "undefined",
      description: "Enhanced prompt text generated or edited by the user",
    },
    {
      name: "onEnhance",
      type: "(prompt: string) => void",
      description: "Callback fired when enhancement is requested",
    },
    {
      name: "onApply",
      type: "(enhancedPrompt: string) => void",
      default: "undefined",
      description: "Optional callback to apply the enhanced prompt",
    },
    {
      name: "onEnhancedPromptChange",
      type: "(value: string) => void",
      default: "undefined",
      description: "Optional callback for editing enhanced prompt text",
    },
    {
      name: "isEnhancing",
      type: "boolean",
      default: "false",
      description: "Whether enhancement is currently in progress",
    },
    {
      name: "title",
      type: "string",
      default: '"Prompt Enhancer"',
      description: "Optional heading for the enhancer panel",
    },
    {
      name: "variant",
      type: '"split" | "inline"',
      default: '"split"',
      description: "Layout mode for comparing and editing prompt versions",
    },
    {
      name: "showDiff",
      type: "boolean",
      default: "true",
      description:
        "Whether to show a lightweight change summary between versions",
    },
  ],

  "saved-styles": [
    {
      name: "styles",
      type: "SavedStyleItem[]",
      description:
        "Array of saved style items with id, name, optional description, values map, and optional isDefault flag",
    },
    {
      name: "selectedStyleId",
      type: "string",
      default: "undefined",
      description: "ID of the currently selected saved style",
    },
    {
      name: "onSelectStyle",
      type: "(styleId: string) => void",
      description: "Callback fired when a saved style is selected",
    },
    {
      name: "onSaveStyle",
      type: "(name: string) => void",
      description: "Callback fired to save current settings under a style name",
    },
    {
      name: "onDeleteStyle",
      type: "(styleId: string) => void",
      default: "undefined",
      description: "Optional callback fired when deleting a saved style",
    },
    {
      name: "title",
      type: "string",
      default: '"Saved Styles"',
      description: "Optional heading for the saved styles panel",
    },
    {
      name: "variant",
      type: '"list" | "cards"',
      default: '"list"',
      description: "Display style for listing saved styles",
    },
    {
      name: "maxVisible",
      type: "number",
      default: "undefined",
      description: "Optional cap on number of style entries shown",
    },
  ],

  "voice-and-tone": [
    {
      name: "axes",
      type: "VoiceToneAxis[]",
      description:
        "Array of tone axes with id, label, left/right labels, value, and optional min/max/step",
    },
    {
      name: "onChange",
      type: "(axisId: string, value: number) => void",
      description: "Callback fired when an axis value changes",
    },
    {
      name: "title",
      type: "string",
      default: '"Voice and Tone"',
      description: "Optional heading for the voice/tone control panel",
    },
    {
      name: "showValues",
      type: "boolean",
      default: "true",
      description: "Whether to display current numeric values for each axis",
    },
    {
      name: "variant",
      type: '"sliders" | "compact"',
      default: '"sliders"',
      description: "Display density of the axis controls",
    },
  ],

  branches: [
    {
      name: "branches",
      type: "BranchItem[]",
      description:
        "Array of branch nodes with id, optional parentId, label, optional preview, optional depth, and optional createdAt",
    },
    {
      name: "activeBranchId",
      type: "string",
      default: "undefined",
      description: "ID of the currently active branch",
    },
    {
      name: "onSelectBranch",
      type: "(branchId: string) => void",
      description: "Callback fired when a branch is selected",
    },
    {
      name: "onCreateBranch",
      type: "(fromBranchId: string) => void",
      description: "Callback fired to fork from an existing branch",
    },
    {
      name: "title",
      type: "string",
      default: '"Branches"',
      description: "Optional heading for the branch explorer",
    },
    {
      name: "variant",
      type: '"tree" | "list"',
      default: '"tree"',
      description: "Visual presentation style for branch navigation",
    },
  ],

  controls: [
    {
      name: "controls",
      type: "ControlCapability[]",
      description:
        "Array of capability controls with id, label, optional description, enabled state, optional locked state, and optional status",
    },
    {
      name: "onToggleControl",
      type: "(controlId: string, enabled: boolean) => void",
      description: "Callback fired when a capability toggle changes",
    },
    {
      name: "title",
      type: "string",
      default: '"Controls"',
      description: "Optional heading for the capability control panel",
    },
    {
      name: "variant",
      type: '"list" | "cards"',
      default: '"list"',
      description: "Display style for the controls UI",
    },
    {
      name: "showStatus",
      type: "boolean",
      default: "true",
      description: "Whether to display capability status badges/tags",
    },
  ],

  "draft-mode": [
    {
      name: "drafts",
      type: "DraftItem[]",
      description:
        "Array of draft entries with id, number, optional label, optional preview, and optional createdAt",
    },
    {
      name: "activeDraftId",
      type: "string",
      default: "undefined",
      description: "ID of the currently active draft",
    },
    {
      name: "onSelectDraft",
      type: "(draftId: string) => void",
      description: "Callback fired when a draft is selected",
    },
    {
      name: "onRevertToDraft",
      type: "(draftId: string) => void",
      description: "Callback fired to revert to a selected draft",
    },
    {
      name: "onBranchFromDraft",
      type: "(draftId: string) => void",
      default: "undefined",
      description: "Optional callback to create a new branch from a draft",
    },
    {
      name: "title",
      type: "string",
      default: '"Draft Mode"',
      description: "Optional heading for the draft history panel",
    },
    {
      name: "variant",
      type: '"list" | "timeline"',
      default: '"list"',
      description: "Visual style for presenting draft history",
    },
  ],

  memory: [
    {
      name: "memories",
      type: "MemoryEntry[]",
      description:
        "Array of memory entries with id, label, value, optional category, optional updatedAt, and optional locked",
    },
    {
      name: "onEditMemory",
      type: "(memoryId: string, value: string) => void",
      description: "Callback fired when a memory value is edited and saved",
    },
    {
      name: "onDeleteMemory",
      type: "(memoryId: string) => void",
      description: "Callback fired when a memory entry is deleted",
    },
    {
      name: "title",
      type: "string",
      default: '"Memory"',
      description: "Optional heading for the memory management panel",
    },
    {
      name: "variant",
      type: '"list" | "cards"',
      default: '"list"',
      description: "Display style for memory entries",
    },
    {
      name: "showTimestamps",
      type: "boolean",
      default: "true",
      description: "Whether to show last-updated timestamps on memory entries",
    },
  ],

  references: [
    {
      name: "references",
      type: "ReferenceItem[]",
      description:
        "Array of reference entries with id, title, optional type, optional location, optional excerpt, optional selected, and optional relevance",
    },
    {
      name: "onSelectReference",
      type: "(referenceId: string) => void",
      default: "undefined",
      description: "Optional callback fired when a reference is selected",
    },
    {
      name: "onRemoveReference",
      type: "(referenceId: string) => void",
      default: "undefined",
      description: "Optional callback fired when a reference is removed",
    },
    {
      name: "title",
      type: "string",
      default: '"References"',
      description: "Optional heading for the references panel",
    },
    {
      name: "variant",
      type: '"list" | "cards"',
      default: '"list"',
      description: "Display style for reference entries",
    },
    {
      name: "showRelevance",
      type: "boolean",
      default: "true",
      description: "Whether to show relevance indicators for each reference",
    },
  ],

  "sample-response": [
    {
      name: "sample",
      type: "string",
      default: "undefined",
      description: "Optional preview text generated for the sample response",
    },
    {
      name: "prompt",
      type: "string",
      default: "undefined",
      description: "Optional prompt context displayed with the sample",
    },
    {
      name: "onGenerateSample",
      type: "() => void",
      description: "Callback fired to request a new sample response",
    },
    {
      name: "onRegenerateSample",
      type: "() => void",
      default: "undefined",
      description: "Optional callback fired to regenerate the sample",
    },
    {
      name: "onAcceptSample",
      type: "() => void",
      default: "undefined",
      description: "Optional callback fired to proceed with full generation",
    },
    {
      name: "isGenerating",
      type: "boolean",
      default: "false",
      description: "Whether sample generation is currently in progress",
    },
    {
      name: "title",
      type: "string",
      default: '"Sample Response"',
      description: "Optional heading for the sample response component",
    },
    {
      name: "variant",
      type: '"card" | "inline"',
      default: '"card"',
      description: "Display style for previewing the sample response",
    },
  ],

  "shared-vision": [
    {
      name: "participants",
      type: "SharedVisionParticipant[]",
      description:
        "Array of collaboration participants with id, name, optional role, and optional active state",
    },
    {
      name: "goals",
      type: "SharedVisionGoal[]",
      description:
        "Array of shared goals with id, text, optional priority, and optional ownerId",
    },
    {
      name: "context",
      type: "SharedVisionContextItem[]",
      description:
        "Array of context items with id, label, value, and optional type (constraint, assumption, input)",
    },
    {
      name: "onAddGoal",
      type: "(goal: string) => void",
      default: "undefined",
      description: "Optional callback fired when adding a new shared goal",
    },
    {
      name: "onSelectParticipant",
      type: "(participantId: string) => void",
      default: "undefined",
      description: "Optional callback fired when selecting a participant",
    },
    {
      name: "title",
      type: "string",
      default: '"Shared Vision"',
      description: "Optional heading for the shared collaboration panel",
    },
    {
      name: "variant",
      type: '"board" | "compact"',
      default: '"board"',
      description: "Display style for the collaboration view",
    },
  ],

  verification: [
    {
      name: "claims",
      type: "VerificationClaim[]",
      description:
        "Array of claims with id, text, confidence, optional status, optional source, and optional url",
    },
    {
      name: "onRunVerification",
      type: "() => void",
      default: "undefined",
      description: "Optional callback to trigger a verification run",
    },
    {
      name: "onSelectClaim",
      type: "(claimId: string) => void",
      default: "undefined",
      description: "Optional callback fired when a claim row is selected",
    },
    {
      name: "title",
      type: "string",
      default: '"Verification"',
      description: "Optional heading for the verification panel",
    },
    {
      name: "showSources",
      type: "boolean",
      default: "true",
      description: "Whether to show supporting source labels/links",
    },
    {
      name: "variant",
      type: '"list" | "inline"',
      default: '"list"',
      description: "Display style for showing verification results",
    },
  ],

  "incognito-mode": [
    {
      name: "enabled",
      type: "boolean",
      description: "Whether private/incognito session mode is currently active",
    },
    {
      name: "onToggle",
      type: "(enabled: boolean) => void",
      default: "undefined",
      description: "Optional callback fired when the mode toggle is changed",
    },
    {
      name: "onEndSession",
      type: "() => void",
      default: "undefined",
      description: "Optional callback to immediately end the private session",
    },
    {
      name: "title",
      type: "string",
      default: '"Incognito Mode"',
      description: "Heading text displayed for the incognito status section",
    },
    {
      name: "description",
      type: "string",
      default: "undefined",
      description:
        "Optional summary text describing the current retention state",
    },
    {
      name: "retentionNotice",
      type: "string",
      default: "undefined",
      description: "Optional explicit note about what data is discarded",
    },
    {
      name: "variant",
      type: '"card" | "banner" | "inline"',
      default: '"card"',
      description: "Presentation style for the incognito mode UI",
    },
  ],

  watermark: [
    {
      name: "label",
      type: "string",
      default: '"AI Provenance"',
      description: "Display label used for the watermark marker",
    },
    {
      name: "visibility",
      type: '"visible" | "invisible"',
      default: '"visible"',
      description: "Whether the marker is user-visible or metadata-only",
    },
    {
      name: "variant",
      type: '"badge" | "inline" | "banner"',
      default: '"badge"',
      description: "Presentation style for the watermark UI",
    },
    {
      name: "confidence",
      type: "number",
      default: "undefined",
      description: "Optional confidence score (0-1) for watermark detection",
    },
    {
      name: "algorithm",
      type: "string",
      default: "undefined",
      description: "Optional algorithm/standard label (for example C2PA)",
    },
    {
      name: "onVerify",
      type: "() => void",
      default: "undefined",
      description: "Optional callback for a user-triggered verification action",
    },
  ],

  avatar: [
    {
      name: "name",
      type: "string",
      description: "Primary display name for the AI agent",
    },
    {
      name: "persona",
      type: "string",
      default: "undefined",
      description:
        "Optional role/persona subtitle displayed below or beside name",
    },
    {
      name: "imageUrl",
      type: "string",
      default: "undefined",
      description: "Optional image source URL for the avatar photo",
    },
    {
      name: "badgeLabel",
      type: "string",
      default: "undefined",
      description: "Optional badge text, for example AI Agent or Reviewer",
    },
    {
      name: "status",
      type: '"online" | "idle" | "offline"',
      default: '"online"',
      description: "Availability/status indicator shown with the avatar",
    },
    {
      name: "size",
      type: '"small" | "medium" | "large"',
      default: '"medium"',
      description: "Avatar visual size",
    },
    {
      name: "variant",
      type: '"inline" | "compact" | "card"',
      default: '"inline"',
      description: "Layout style for presenting the avatar identity",
    },
    {
      name: "onSelect",
      type: "() => void",
      default: "undefined",
      description: "Optional callback fired when profile action is selected",
    },
  ],

  color: [
    {
      name: "options",
      type: "ColorOption[]",
      description:
        "Available palette entries with id, label, hex value, and optional description",
    },
    {
      name: "selectedColorId",
      type: "string",
      default: "undefined",
      description: "ID of the currently active color option",
    },
    {
      name: "onSelectColor",
      type: "(colorId: string) => void",
      default: "undefined",
      description: "Optional callback fired when a color option is selected",
    },
    {
      name: "title",
      type: "string",
      default: '"AI Identity Color"',
      description: "Heading shown above the color selector",
    },
    {
      name: "showLabels",
      type: "boolean",
      default: "true",
      description: "Whether color labels are rendered alongside swatches",
    },
    {
      name: "variant",
      type: '"swatches" | "chips" | "card"',
      default: '"swatches"',
      description: "Visual layout style for the color selector",
    },
  ],

  "stream-of-thought": [
    {
      name: "steps",
      type: "ThoughtStep[]",
      description:
        'Array of thought steps with id, type ("thinking" | "action" | "tool_call" | "result"), content, timestamp, and optional metadata',
    },
    {
      name: "isStreaming",
      type: "boolean",
      default: "false",
      description: "Whether new steps are still being streamed in",
    },
    {
      name: "collapsible",
      type: "boolean",
      default: "false",
      description: "Allow the thought stream to be collapsed/expanded",
    },
  ],

  citation: [
    {
      name: "citations",
      type: "CitationItem[]",
      description:
        "Array of citation items with id, source, url, snippet, and relevance score",
    },
    {
      name: "title",
      type: "string",
      default: "undefined",
      description: "Heading text above the citations list",
    },
    {
      name: "maxVisible",
      type: "number",
      default: "undefined",
      description: 'Maximum citations to show before a "show more" toggle',
    },
  ],

  regenerate: [
    {
      name: "onRegenerate",
      type: "() => void",
      description: "Callback fired when regeneration is triggered",
    },
    {
      name: "isRegenerating",
      type: "boolean",
      default: "false",
      description: "Whether regeneration is currently in progress",
    },
    {
      name: "variant",
      type: '"button" | "icon" | "dropdown"',
      default: '"button"',
      description:
        "Visual variant — button, icon-only, or dropdown with options",
    },
    {
      name: "options",
      type: "{ label: string; onSelect: () => void }[]",
      default: "undefined",
      description:
        'Dropdown menu options for regeneration variants (requires variant="dropdown")',
    },
  ],

  disclosure: [
    {
      name: "variant",
      type: '"badge" | "banner" | "inline"',
      description: "Display style of the disclosure indicator",
    },
    {
      name: "type",
      type: '"ai-generated" | "ai-assisted" | "ai-suggested"',
      description: "The nature of AI involvement in the content",
    },
    {
      name: "model",
      type: "string",
      default: "undefined",
      description: "Name of the AI model used (e.g. GPT-4, Claude)",
    },
    {
      name: "timestamp",
      type: "Date",
      default: "undefined",
      description: "When the AI-generated content was created",
    },
    {
      name: "customLabel",
      type: "string",
      default: "undefined",
      description: "Override the default disclosure label text",
    },
  ],

  variations: [
    {
      name: "variations",
      type: "VariationItem[]",
      description:
        "Array of variation items with id, content, optional label, and metadata",
    },
    {
      name: "selectedId",
      type: "string",
      default: "undefined",
      description: "ID of the currently selected variation",
    },
    {
      name: "onSelect",
      type: "(id: string) => void",
      default: "undefined",
      description: "Callback fired when a variation is selected",
    },
    {
      name: "layout",
      type: '"grid" | "list" | "tabs"',
      default: '"grid"',
      description: "Layout style for displaying variations",
    },
    {
      name: "columns",
      type: "2 | 3",
      default: "2",
      description: "Number of columns in grid layout",
    },
  ],

  "cost-estimate": [
    {
      name: "breakdown",
      type: "CostBreakdown",
      description:
        "Cost breakdown object with inputTokens, outputTokens, totalTokens, inputCost, outputCost, totalCost, and optional model",
    },
    {
      name: "currency",
      type: "string",
      default: '"USD"',
      description: "Currency code for cost display",
    },
    {
      name: "showTokens",
      type: "boolean",
      default: "false",
      description: "Whether to display token counts alongside costs",
    },
  ],

  "model-management": [
    {
      name: "models",
      type: "ModelInfo[]",
      description:
        "Array of model definitions with id, name, provider, description, contextWindow, maxTokens, costPer1kInput, costPer1kOutput, capabilities",
    },
    {
      name: "selectedModelId",
      type: "string",
      description: "ID of the currently selected model",
    },
    {
      name: "onSelectModel",
      type: "(modelId: string) => void",
      description: "Callback fired when a model is selected",
    },
    {
      name: "showDetails",
      type: "boolean",
      default: "false",
      description:
        "Whether to show expanded model details (context window, costs)",
    },
    {
      name: "groupByProvider",
      type: "boolean",
      default: "false",
      description: "Group models under their provider headings",
    },
  ],

  modes: [
    {
      name: "modes",
      type: "ModeOption[]",
      description:
        "Array of mode options with id, label, optional description/icon, and optional disabled flag",
    },
    {
      name: "selectedModeId",
      type: "string",
      description: "ID of the currently selected mode",
    },
    {
      name: "onModeChange",
      type: "(modeId: string) => void",
      description: "Callback fired when mode selection changes",
    },
    {
      name: "title",
      type: "string",
      default: '"Modes"',
      description: "Optional heading shown above mode controls",
    },
    {
      name: "variant",
      type: '"segmented" | "tabs"',
      default: '"segmented"',
      description: "Display style for mode selection",
    },
  ],

  connectors: [
    {
      name: "sources",
      type: "ConnectorSource[]",
      description:
        'Array of source entries with id, name, optional type, status ("connected" | "syncing" | "error" | "disconnected"), description, and lastSyncedAt',
    },
    {
      name: "onConnect",
      type: "(sourceId: string) => void",
      description: "Callback fired when the user connects a source",
    },
    {
      name: "onDisconnect",
      type: "(sourceId: string) => void",
      description: "Callback fired when the user disconnects a source",
    },
    {
      name: "onSync",
      type: "(sourceId: string) => void",
      default: "undefined",
      description:
        "Optional callback fired when the user manually triggers a sync",
    },
    {
      name: "title",
      type: "string",
      default: '"Connectors"',
      description: "Optional heading shown above the connectors list",
    },
    {
      name: "variant",
      type: '"list" | "cards"',
      default: '"list"',
      description: "Visual presentation style for source items",
    },
  ],
  "chat-composer": [
    {
      name: "value",
      type: "string",
      description: "The prompt text",
    },
    {
      name: "onChange",
      type: "(value: string) => void",
      description: "Called when the prompt text changes",
    },
    {
      name: "onSend",
      type: "(prompt: string) => void",
      description: "Called when the user sends the prompt",
    },
    {
      name: "isLoading",
      type: "boolean",
      default: "false",
      description: "Disables the input while a response is generated",
    },
    {
      name: "placeholder",
      type: "string",
      default: '"Ask anything..."',
      description: "Placeholder text for the prompt field",
    },
    {
      name: "attachments",
      type: "AttachmentItem[]",
      description: "Files attached to the prompt",
    },
    {
      name: "onAddFiles",
      type: "(files: File[]) => void",
      description: "Called with the files the user adds",
    },
    {
      name: "onRemoveFile",
      type: "(id: string) => void",
      description: "Called with the id of the file the user removes",
    },
    {
      name: "modes",
      type: "ModeOption[]",
      description: "The modes the user can choose between",
    },
    {
      name: "selectedModeId",
      type: "string",
      description: "The id of the selected mode",
    },
    {
      name: "onModeChange",
      type: "(modeId: string) => void",
      description: "Called when the user picks a mode",
    },
    {
      name: "models",
      type: "ModelInfo[]",
      description: "The models the user can choose between",
    },
    {
      name: "selectedModelId",
      type: "string",
      description: "The id of the selected model",
    },
    {
      name: "onSelectModel",
      type: "(modelId: string) => void",
      description: "Called when the user picks a model",
    },
    {
      name: "enhancedPrompt",
      type: "string",
      default: "undefined",
      description:
        "The suggested rewrite of the prompt, once your app has produced one",
    },
    {
      name: "isEnhancing",
      type: "boolean",
      default: "false",
      description: "Disables the Enhance button while a rewrite is generated",
    },
    {
      name: "onEnhance",
      type: "(prompt: string) => void",
      description:
        "Called when the user asks for a rewrite. Return it as enhancedPrompt",
    },
  ],
  "chat-welcome": [
    {
      name: "title",
      type: "string",
      description: "The greeting shown above the actions",
    },
    {
      name: "subtitle",
      type: "string",
      default: "undefined",
      description: "A line of supporting text under the title",
    },
    {
      name: "actions",
      type: "InitialCtaAction[]",
      description: "The main ways to begin a conversation",
    },
    {
      name: "onAction",
      type: "(action: InitialCtaAction) => void",
      description: "Called when the user picks one of the actions",
    },
    {
      name: "suggestions",
      type: "StarterPrompt[]",
      description: "Starter prompts the user can pick from",
    },
    {
      name: "onSelectSuggestion",
      type: "(prompt: StarterPrompt) => void",
      description: "Called when the user picks a suggestion",
    },
    {
      name: "templates",
      type: "TemplateItem[]",
      description: "Reusable prompts, some with blanks to fill in",
    },
    {
      name: "onSelectTemplate",
      type: "(template: TemplateItem, variables?: Record<string, string>) => void",
      description: "Called when the user picks a template",
    },
    {
      name: "model",
      type: "string",
      default: "undefined",
      description: "The model named in the AI disclosure",
    },
  ],
  "chat-response": [
    {
      name: "content",
      type: "string",
      description: "The answer text",
    },
    {
      name: "steps",
      type: "ThoughtStep[]",
      description: "The reasoning behind the answer",
    },
    {
      name: "isStreaming",
      type: "boolean",
      default: "false",
      description: "Shows that the reasoning is still being produced",
    },
    {
      name: "citations",
      type: "CitationItem[]",
      description: "The sources the answer draws on",
    },
    {
      name: "onRegenerate",
      type: "() => void",
      description: "Called when the user asks for another answer",
    },
    {
      name: "isRegenerating",
      type: "boolean",
      default: "false",
      description: "Disables the Regenerate button while a new answer is made",
    },
    {
      name: "caveat",
      type: "string",
      default: "undefined",
      description: "A warning about the answer. Hidden when unset",
    },
    {
      name: "followUps",
      type: "FollowUpItem[]",
      description: "Suggested next questions",
    },
    {
      name: "onSelectFollowUp",
      type: "(followUp: FollowUpItem) => void",
      description: "Called when the user picks a follow-up",
    },
  ],
  "chat-assistant": [
    {
      name: "conversations",
      type: "ChatAssistantConversation[]",
      description: "The conversations listed in the sidebar",
    },
    {
      name: "activeConversationId",
      type: "string",
      default: "undefined",
      description: "The conversation shown in the thread",
    },
    {
      name: "onSelectConversation",
      type: "(conversationId: string) => void",
      description: "Called when the user picks a conversation",
    },
    {
      name: "onNewConversation",
      type: "() => void",
      description: "Called when the user starts a new chat",
    },
    {
      name: "messages",
      type: "ChatAssistantMessage[]",
      description:
        "The thread. Assistant messages carry the data for their Chat response block. While it is empty the welcome shows instead",
    },
    {
      name: "welcome",
      type: "ChatWelcomeProps",
      description:
        "Props for the Chat welcome block shown before the first message",
    },
    {
      name: "composer",
      type: "ChatComposerProps",
      description:
        "Props for the Chat composer block: prompt, files, mode, model and onSend",
    },
    {
      name: "onRegenerate",
      type: "(messageId: string) => void",
      description: "Called when the user asks for another answer to a message",
    },
    {
      name: "onSelectFollowUp",
      type: "(messageId: string, followUp: FollowUpItem) => void",
      description: "Called when the user picks a follow-up under a message",
    },
  ],
  "agent-plan-review": [
    {
      name: "title",
      type: "string",
      default: '"Plan"',
      description: "Heading of the plan",
    },
    {
      name: "steps",
      type: "ActionPlanStep[]",
      description: "The steps the agent proposes to take",
    },
    {
      name: "onStepClick",
      type: "(stepId: string) => void",
      default: "undefined",
      description: "Called when the user opens a step",
    },
    {
      name: "breakdown",
      type: "CostBreakdown",
      description: "What running the plan is expected to cost",
    },
    {
      name: "currency",
      type: "string",
      default: '"USD"',
      description: "Currency the cost is shown in",
    },
    {
      name: "consentItems",
      type: "ConsentItem[]",
      description: "What the user is asked to allow before the agent starts",
    },
    {
      name: "onApprove",
      type: "(acceptedIds: string[]) => void",
      description:
        "Called with the ids of the allowed consent items when the user approves",
    },
    {
      name: "onReject",
      type: "() => void",
      description: "Called when the user rejects the plan",
    },
    {
      name: "controls",
      type: "ControlCapability[]",
      description: "What the agent may do while it runs",
    },
    {
      name: "onToggleControl",
      type: "(controlId: string, enabled: boolean) => void",
      description: "Called when the user switches a control",
    },
  ],
  "agent-run-progress": [
    {
      name: "steps",
      type: "ThoughtStep[]",
      description: "What the agent is thinking and doing now",
    },
    {
      name: "isStreaming",
      type: "boolean",
      default: "false",
      description: "Shows that the agent is still working",
    },
    {
      name: "claims",
      type: "VerificationClaim[]",
      description: "Claims the agent made, with how far each is verified",
    },
    {
      name: "onRunVerification",
      type: "() => void",
      default: "undefined",
      description: "Called when the user asks to verify the claims",
    },
    {
      name: "onSelectClaim",
      type: "(claimId: string) => void",
      default: "undefined",
      description: "Called when the user opens a claim",
    },
    {
      name: "controls",
      type: "ControlCapability[]",
      description: "What the agent may do; the user can change it mid-run",
    },
    {
      name: "onToggleControl",
      type: "(controlId: string, enabled: boolean) => void",
      description: "Called when the user switches a control",
    },
    {
      name: "entries",
      type: "FootprintEntry[]",
      description: "The actions the agent has taken so far",
    },
    {
      name: "onEntryClick",
      type: "(entryId: string) => void",
      default: "undefined",
      description: "Called when the user opens an action",
    },
    {
      name: "onClearEntries",
      type: "() => void",
      default: "undefined",
      description: "Called when the user clears the action history",
    },
  ],
  "agent-memory-panel": [
    {
      name: "memories",
      type: "MemoryEntry[]",
      description: "What the agent remembers about the user",
    },
    {
      name: "onEditMemory",
      type: "(memoryId: string, value: string) => void",
      description: "Called when the user edits a memory",
    },
    {
      name: "onDeleteMemory",
      type: "(memoryId: string) => void",
      description: "Called when the user deletes a memory",
    },
    {
      name: "dataItems",
      type: "DataOwnershipItem[]",
      description: "The kinds of data the agent stores about the user",
    },
    {
      name: "onDeleteData",
      type: "(dataId: string) => void",
      description: "Called when the user deletes one kind of stored data",
    },
    {
      name: "onExportData",
      type: "() => void",
      description: "Called when the user exports their data",
    },
    {
      name: "onDeleteAllData",
      type: "() => void",
      description: "Called when the user deletes all their data",
    },
    {
      name: "incognito",
      type: "boolean",
      description: "Whether the agent is working without saving anything",
    },
    {
      name: "onToggleIncognito",
      type: "(enabled: boolean) => void",
      description: "Called when the user turns incognito on or off",
    },
    {
      name: "onEndIncognitoSession",
      type: "() => void",
      default: "undefined",
      description: "Called when the user ends the incognito session",
    },
    {
      name: "incognitoDescription",
      type: "string",
      default: "undefined",
      description: "Explains what incognito does here",
    },
    {
      name: "retentionNotice",
      type: "string",
      default: "undefined",
      description: "What happens to data when the incognito session ends",
    },
  ],
  "agent-workspace": [
    {
      name: "taskTitle",
      type: "string",
      description: "The task the agent is working on, shown above the blocks",
    },
    {
      name: "planReview",
      type: "AgentPlanReviewProps",
      description:
        "Props for the Agent plan review block: steps, cost, consent and controls",
    },
    {
      name: "runProgress",
      type: "AgentRunProgressProps",
      description:
        "Props for the Agent run progress block: reasoning, claims, controls and actions",
    },
    {
      name: "memoryPanel",
      type: "AgentMemoryPanelProps",
      description:
        "Props for the Agent memory panel block: memories, stored data and incognito",
    },
  ],
  "writing-inline-toolbar": [
    {
      name: "selectedText",
      type: "string",
      description: "The passage the user selected in the editor",
    },
    {
      name: "actions",
      type: "InlineActionItem[]",
      description: "Quick actions on the selection, such as copy or delete",
    },
    {
      name: "onAction",
      type: "(actionId: string) => void",
      description: "Called when the user picks a quick action",
    },
    {
      name: "transformOptions",
      type: "TransformOption[]",
      description:
        "Ways to rewrite the selection, such as shorter or more formal",
    },
    {
      name: "onTransform",
      type: "(optionId: string) => void",
      description: "Called when the user picks a transformation",
    },
    {
      name: "transformedText",
      type: "string",
      default: "undefined",
      description: "The rewritten selection, shown in place of the original",
    },
    {
      name: "isTransforming",
      type: "boolean",
      default: "false",
      description: "Shows that a transformation is running",
    },
    {
      name: "onExpand",
      type: "() => void",
      description: "Called when the user asks to expand the selection",
    },
    {
      name: "expandedText",
      type: "string",
      default: "undefined",
      description: "The expanded selection",
    },
    {
      name: "isExpanding",
      type: "boolean",
      default: "false",
      description: "Shows that the expansion is running",
    },
    {
      name: "summary",
      type: "string",
      description: "A short summary of the selection",
    },
    {
      name: "onRegenerateSummary",
      type: "() => void",
      default: "undefined",
      description: "Called when the user asks for a new summary",
    },
    {
      name: "onCopySummary",
      type: "() => void",
      default: "undefined",
      description: "Called when the user copies the summary",
    },
    {
      name: "isSummarizing",
      type: "boolean",
      default: "false",
      description: "Shows that the summary is being written",
    },
    {
      name: "restyleOptions",
      type: "RestyleOption[]",
      description: "Writing styles the selection can be rewritten in",
    },
    {
      name: "onRestyle",
      type: "(optionId: string) => void",
      description: "Called when the user picks a style",
    },
    {
      name: "restyledText",
      type: "string",
      default: "undefined",
      description: "The selection rewritten in the chosen style",
    },
    {
      name: "isRestyling",
      type: "boolean",
      default: "false",
      description: "Shows that the restyle is running",
    },
  ],
  "writing-style-panel": [
    {
      name: "axes",
      type: "VoiceToneAxis[]",
      description: "Voice and tone sliders; each axis carries its own value",
    },
    {
      name: "onChangeAxis",
      type: "(axisId: string, value: number) => void",
      description: "Called when the user moves a slider",
    },
    {
      name: "presets",
      type: "PresetStyle[]",
      description: "Ready-made styles the user can apply",
    },
    {
      name: "selectedPresetId",
      type: "string",
      default: "undefined",
      description: "The preset currently applied",
    },
    {
      name: "onApplyPreset",
      type: "(presetId: string, values: Record<string, unknown>) => void",
      description: "Called when the user applies a preset",
    },
    {
      name: "savedStyles",
      type: "SavedStyleItem[]",
      description: "Styles the user saved",
    },
    {
      name: "selectedStyleId",
      type: "string",
      default: "undefined",
      description: "The saved style currently in use",
    },
    {
      name: "onSelectStyle",
      type: "(styleId: string) => void",
      description: "Called when the user picks a saved style",
    },
    {
      name: "onSaveStyle",
      type: "(name: string) => void",
      description: "Called with the name the user gives the current style",
    },
    {
      name: "onDeleteStyle",
      type: "(styleId: string) => void",
      default: "undefined",
      description: "Called when the user deletes a saved style",
    },
  ],
  "writing-draft-compare": [
    {
      name: "variations",
      type: "VariationItem[]",
      description: "Alternative takes on the same passage, side by side",
    },
    {
      name: "selectedVariationId",
      type: "string",
      default: "undefined",
      description: "The variation the user picked",
    },
    {
      name: "onSelectVariation",
      type: "(variationId: string) => void",
      description: "Called when the user picks a variation",
    },
    {
      name: "drafts",
      type: "DraftItem[]",
      description: "The saved versions of the document, oldest first",
    },
    {
      name: "activeDraftId",
      type: "string",
      default: "undefined",
      description: "The draft currently open",
    },
    {
      name: "onSelectDraft",
      type: "(draftId: string) => void",
      description: "Called when the user opens a draft",
    },
    {
      name: "onRevertToDraft",
      type: "(draftId: string) => void",
      description: "Called when the user reverts the document to a draft",
    },
    {
      name: "onBranchFromDraft",
      type: "(draftId: string) => void",
      default: "undefined",
      description: "Called when the user branches from a draft",
    },
    {
      name: "branches",
      type: "BranchItem[]",
      description: "The lines of editing the document has split into",
    },
    {
      name: "activeBranchId",
      type: "string",
      default: "undefined",
      description: "The branch currently open",
    },
    {
      name: "onSelectBranch",
      type: "(branchId: string) => void",
      description: "Called when the user switches branch",
    },
    {
      name: "onCreateBranch",
      type: "(fromBranchId: string) => void",
      description: "Called when the user branches from a branch",
    },
  ],
  "writing-editor": [
    {
      name: "documentTitle",
      type: "string",
      description: "The title shown above the document",
    },
    {
      name: "content",
      type: "string",
      description: "The text being written",
    },
    {
      name: "onContentChange",
      type: "(content: string) => void",
      description: "Called when the user edits the text",
    },
    {
      name: "inlineToolbar",
      type: "WritingInlineToolbarProps",
      description:
        "Props for the Writing inline toolbar block: actions on the selection",
    },
    {
      name: "stylePanel",
      type: "WritingStylePanelProps",
      description:
        "Props for the Writing style panel block: voice, presets and saved styles",
    },
    {
      name: "draftCompare",
      type: "WritingDraftCompareProps",
      description:
        "Props for the Writing draft compare block: variations, drafts and branches",
    },
  ],
  "research-query-bar": [
    {
      name: "placeholder",
      type: "string",
      default: "undefined",
      description: "Hint text for the question field",
    },
    {
      name: "query",
      type: "string",
      default: "undefined",
      description:
        "The question being typed. Leave unset for the field to keep its own text",
    },
    {
      name: "onQueryChange",
      type: "(query: string) => void",
      default: "undefined",
      description: "Called with the new text on every edit",
    },
    {
      name: "onSubmit",
      type: "(query: string) => void",
      description: "Called with the question when the user searches",
    },
    {
      name: "isSearching",
      type: "boolean",
      default: "undefined",
      description: "Shows that a search is running",
    },
    {
      name: "filterGroups",
      type: "FilterGroup[]",
      description:
        "Ways to narrow the search, such as date range or source type",
    },
    {
      name: "filterValues",
      type: "Record<string, unknown>",
      description: "The current value of each filter group, keyed by group id",
    },
    {
      name: "onChangeFilter",
      type: "(groupId: string, value: unknown) => void",
      description: "Called when the user changes a filter",
    },
    {
      name: "onClearFilters",
      type: "() => void",
      default: "undefined",
      description: "Called when the user clears every filter",
    },
    {
      name: "connectors",
      type: "ConnectorSource[]",
      description: "The places the research can search",
    },
    {
      name: "onConnect",
      type: "(sourceId: string) => void",
      description: "Called when the user connects a source",
    },
    {
      name: "onDisconnect",
      type: "(sourceId: string) => void",
      description: "Called when the user disconnects a source",
    },
    {
      name: "onSyncConnector",
      type: "(sourceId: string) => void",
      default: "undefined",
      description: "Called when the user asks a source to sync",
    },
    {
      name: "modes",
      type: "ModeOption[]",
      description: "How deep to go, such as quick answer or deep research",
    },
    {
      name: "selectedModeId",
      type: "string",
      description: "The id of the mode in use",
    },
    {
      name: "onModeChange",
      type: "(modeId: string) => void",
      description: "Called when the user switches mode",
    },
  ],
  "research-answer": [
    {
      name: "sources",
      type: "SynthesisSource[]",
      description: "The material the answer was drawn from",
    },
    {
      name: "insights",
      type: "SynthesisInsight[]",
      description: "The findings, each linked to the sources behind it",
    },
    {
      name: "onSourceClick",
      type: "(sourceId: string) => void",
      default: "undefined",
      description: "Called when the user clicks a source",
    },
    {
      name: "onRegenerate",
      type: "() => void",
      default: "undefined",
      description: "Called when the user asks for a new answer",
    },
    {
      name: "isProcessing",
      type: "boolean",
      default: "undefined",
      description: "Shows that the answer is being written",
    },
    {
      name: "citations",
      type: "CitationItem[]",
      description: "The passages quoted in the answer",
    },
    {
      name: "caveat",
      type: "string",
      description:
        "What the reader should keep in mind, such as gaps or low confidence",
    },
    {
      name: "followUps",
      type: "FollowUpItem[]",
      description: "Questions that dig further into the answer",
    },
    {
      name: "onSelectFollowUp",
      type: "(followUp: FollowUpItem) => void",
      description: "Called with the follow-up the user picks",
    },
  ],
  "research-sources": [
    {
      name: "references",
      type: "ReferenceItem[]",
      description: "The sources behind the answer",
    },
    {
      name: "onSelectReference",
      type: "(referenceId: string) => void",
      default: "undefined",
      description: "Called when the user selects a reference",
    },
    {
      name: "onRemoveReference",
      type: "(referenceId: string) => void",
      default: "undefined",
      description: "Called when the user removes a reference",
    },
    {
      name: "claims",
      type: "VerificationClaim[]",
      description:
        "Claims from the answer, each with how well its source backs it",
    },
    {
      name: "onRunVerification",
      type: "() => void",
      default: "undefined",
      description: "Called when the user asks to check the claims again",
    },
    {
      name: "onSelectClaim",
      type: "(claimId: string) => void",
      default: "undefined",
      description: "Called when the user selects a claim",
    },
    {
      name: "footprints",
      type: "FootprintEntry[]",
      description: "The searches and lookups behind the answer",
    },
    {
      name: "onFootprintClick",
      type: "(entryId: string) => void",
      default: "undefined",
      description: "Called when the user opens an entry in the search trail",
    },
    {
      name: "onClearFootprints",
      type: "() => void",
      default: "undefined",
      description: "Called when the user clears the search trail",
    },
  ],
  "research-assistant": [
    {
      name: "queryBar",
      type: "ResearchQueryBarProps",
      description:
        "Props for the Research query bar block: question, filters, connectors and modes",
    },
    {
      name: "answer",
      type: "ResearchAnswerProps",
      description:
        "Props for the Research answer block: findings, citations, caveat and follow-ups",
    },
    {
      name: "sources",
      type: "ResearchSourcesProps",
      description:
        "Props for the Research sources block: references, verification and search trail",
    },
  ],
};
