import { type ReactNode } from "react";

/**
 * Core type definitions for AI UX patterns
 */

// ── Wayfinder Patterns ──

export interface StarterPrompt {
  id: string;
  title: string;
  description?: string;
  prompt: string;
  category?: string;
  icon?: ReactNode;
}

export interface SuggestionsProps {
  suggestions: StarterPrompt[];
  onSelect: (prompt: StarterPrompt) => void;
  columns?: 2 | 3 | 4;
  variant?: "chip" | "card";
}

// ── Input Patterns ──

export interface OpenInputProps {
  placeholder?: string;
  /** Makes the field controlled. Leave unset for the field to keep its own text. */
  value?: string;
  /** Called with the new text on every edit, and with "" after a submit unless `clearOnSubmit` is false. */
  onChange?: (value: string) => void;
  onSubmit: (prompt: string) => void;
  /** Empty the field after a submit. Defaults to true; set false to keep the submitted text. */
  clearOnSubmit?: boolean;
  isLoading?: boolean;
  suggestions?: string[];
  multiModal?: boolean;
  acceptedFileTypes?: string[];
  maxLength?: number;
}

// ── Tuner Patterns ──

export interface ParameterControlItem {
  id: string;
  label: string;
  type: "slider" | "toggle" | "select" | "matrix";
  value: unknown;
  min?: number;
  max?: number;
  step?: number;
  options?: { label: string; value: unknown }[];
  description?: string;
}

export interface ParameterControlProps {
  parameters: ParameterControlItem[];
  onChange: (id: string, value: unknown) => void;
  title?: string;
  layout?: "vertical" | "horizontal";
}

export interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  description?: string;
  contextWindow?: number;
  maxTokens?: number;
  costPer1kInput?: number;
  costPer1kOutput?: number;
  capabilities?: string[];
}

export interface ModelManagementProps {
  models: ModelInfo[];
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  showDetails?: boolean;
  groupByProvider?: boolean;
}

export interface ModeOption {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ModesProps {
  modes: ModeOption[];
  selectedModeId: string;
  onModeChange: (modeId: string) => void;
  title?: string;
  variant?: "segmented" | "tabs";
}

export interface PresetStyle {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  values: Record<string, unknown>;
}

export interface PresetStylesProps {
  presets: PresetStyle[];
  selectedPresetId?: string;
  onApplyPreset: (presetId: string, values: Record<string, unknown>) => void;
  title?: string;
  variant?: "buttons" | "cards";
}

export interface PromptEnhancerProps {
  prompt: string;
  enhancedPrompt?: string;
  onEnhance: (prompt: string) => void;
  onApply?: (enhancedPrompt: string) => void;
  onEnhancedPromptChange?: (value: string) => void;
  isEnhancing?: boolean;
  title?: string;
  variant?: "split" | "inline";
  showDiff?: boolean;
}

export interface SavedStyleItem {
  id: string;
  name: string;
  description?: string;
  values: Record<string, unknown>;
  isDefault?: boolean;
}

export interface SavedStylesProps {
  styles: SavedStyleItem[];
  selectedStyleId?: string;
  onSelectStyle: (styleId: string) => void;
  onSaveStyle: (name: string) => void;
  onDeleteStyle?: (styleId: string) => void;
  title?: string;
  variant?: "list" | "cards";
  maxVisible?: number;
}

export interface VoiceToneAxis {
  id: string;
  label: string;
  leftLabel: string;
  rightLabel: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface VoiceAndToneProps {
  axes: VoiceToneAxis[];
  onChange: (axisId: string, value: number) => void;
  title?: string;
  showValues?: boolean;
  variant?: "sliders" | "compact";
}

// ── Governor Patterns ──

export interface ThoughtStep {
  id: string;
  type: "thinking" | "action" | "tool_call" | "result";
  content: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

export interface StreamOfThoughtProps {
  steps: ThoughtStep[];
  isStreaming?: boolean;
  collapsible?: boolean;
}

export interface CitationItem {
  id: string;
  source: string;
  url?: string;
  snippet: string;
  relevance?: number;
}

export interface CitationProps {
  citation: CitationItem;
}

export interface CitationsListProps {
  citations: CitationItem[];
  title?: string;
  maxVisible?: number;
}

export interface InlineCitationProps {
  citationNumber: number;
  source: string;
  url?: string;
}

export interface VariationItem {
  id: string;
  content: string;
  label?: string;
  metadata?: Record<string, unknown>;
}

export interface VariationsProps {
  variations: VariationItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  layout?: "grid" | "list" | "tabs";
  columns?: 2 | 3;
}

export interface CostBreakdown {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  model?: string;
}

export interface CostEstimateProps {
  breakdown: CostBreakdown;
  currency?: string;
  showTokens?: boolean;
}

export interface BranchItem {
  id: string;
  parentId?: string;
  label: string;
  preview?: string;
  depth?: number;
  createdAt?: Date;
}

export interface BranchesProps {
  branches: BranchItem[];
  activeBranchId?: string;
  onSelectBranch: (branchId: string) => void;
  onCreateBranch: (fromBranchId: string) => void;
  title?: string;
  variant?: "tree" | "list";
}

export interface ControlCapability {
  id: string;
  label: string;
  description?: string;
  enabled: boolean;
  locked?: boolean;
  status?: "active" | "disabled" | "restricted";
}

export interface ControlsProps {
  controls: ControlCapability[];
  onToggleControl: (controlId: string, enabled: boolean) => void;
  title?: string;
  variant?: "list" | "cards";
  showStatus?: boolean;
}

export interface DraftItem {
  id: string;
  number: number;
  label?: string;
  preview?: string;
  createdAt?: Date;
}

export interface DraftModeProps {
  drafts: DraftItem[];
  activeDraftId?: string;
  onSelectDraft: (draftId: string) => void;
  onRevertToDraft: (draftId: string) => void;
  onBranchFromDraft?: (draftId: string) => void;
  title?: string;
  variant?: "list" | "timeline";
}

export interface MemoryEntry {
  id: string;
  label: string;
  value: string;
  category?: string;
  updatedAt?: Date;
  locked?: boolean;
}

export interface MemoryProps {
  memories: MemoryEntry[];
  onEditMemory: (memoryId: string, value: string) => void;
  onDeleteMemory: (memoryId: string) => void;
  title?: string;
  variant?: "list" | "cards";
  showTimestamps?: boolean;
}

export interface ReferenceItem {
  id: string;
  title: string;
  type?: "url" | "document" | "snippet";
  location?: string;
  excerpt?: string;
  selected?: boolean;
  relevance?: number;
}

export interface ReferencesProps {
  references: ReferenceItem[];
  onSelectReference?: (referenceId: string) => void;
  onRemoveReference?: (referenceId: string) => void;
  title?: string;
  variant?: "list" | "cards";
  showRelevance?: boolean;
}

export interface SampleResponseProps {
  sample?: string;
  prompt?: string;
  onGenerateSample: () => void;
  onRegenerateSample?: () => void;
  onAcceptSample?: () => void;
  isGenerating?: boolean;
  title?: string;
  variant?: "card" | "inline";
}

export interface SharedVisionParticipant {
  id: string;
  name: string;
  role?: string;
  isActive?: boolean;
}

export interface SharedVisionGoal {
  id: string;
  text: string;
  priority?: "high" | "medium" | "low";
  ownerId?: string;
}

export interface SharedVisionContextItem {
  id: string;
  label: string;
  value: string;
  type?: "constraint" | "assumption" | "input";
}

export interface SharedVisionProps {
  participants: SharedVisionParticipant[];
  goals: SharedVisionGoal[];
  context: SharedVisionContextItem[];
  onAddGoal?: (goal: string) => void;
  onSelectParticipant?: (participantId: string) => void;
  title?: string;
  variant?: "board" | "compact";
}

export interface VerificationClaim {
  id: string;
  text: string;
  confidence: number;
  status?: "verified" | "uncertain" | "disputed";
  source?: string;
  url?: string;
}

export interface VerificationProps {
  claims: VerificationClaim[];
  onRunVerification?: () => void;
  onSelectClaim?: (claimId: string) => void;
  title?: string;
  showSources?: boolean;
  variant?: "list" | "inline";
}

// ── Prompt Action Patterns ──

export interface RegenerateProps {
  onRegenerate: () => void;
  isRegenerating?: boolean;
  variant?: "button" | "icon" | "dropdown";
  options?: {
    label: string;
    onSelect: () => void;
  }[];
}

// ── Trust Builder Patterns ──

export interface DisclosureProps {
  variant: "badge" | "banner" | "inline";
  type: "ai-generated" | "ai-assisted" | "ai-suggested";
  model?: string;
  timestamp?: Date;
  customLabel?: string;
}

export interface CaveatProps {
  message: string;
  variant?: "inline" | "banner" | "tooltip";
  severity?: "info" | "warning" | "error";
  title?: string;
  learnMoreUrl?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export interface ConsentItem {
  id: string;
  label: string;
  description?: string;
  required?: boolean;
  defaultChecked?: boolean;
}

export interface ConsentProps {
  items: ConsentItem[];
  onAccept: (acceptedIds: string[]) => void;
  onDecline?: () => void;
  title?: string;
  description?: string;
  acceptLabel?: string;
  declineLabel?: string;
  variant?: "modal" | "inline" | "banner";
}

export interface IncognitoModeProps {
  enabled: boolean;
  onToggle?: (enabled: boolean) => void;
  onEndSession?: () => void;
  title?: string;
  description?: string;
  retentionNotice?: string;
  variant?: "card" | "banner" | "inline";
}

export interface WatermarkProps {
  label?: string;
  visibility?: "visible" | "invisible";
  variant?: "badge" | "inline" | "banner";
  confidence?: number;
  algorithm?: string;
  onVerify?: () => void;
}

export interface AvatarProps {
  name: string;
  persona?: string;
  imageUrl?: string;
  badgeLabel?: string;
  status?: "online" | "idle" | "offline";
  size?: "small" | "medium" | "large";
  variant?: "inline" | "compact" | "card";
  onSelect?: () => void;
}

export interface ColorOption {
  id: string;
  label: string;
  value: string;
  description?: string;
}

export interface ColorProps {
  options: ColorOption[];
  selectedColorId?: string;
  onSelectColor?: (colorId: string) => void;
  title?: string;
  showLabels?: boolean;
  variant?: "swatches" | "chips" | "card";
}

// ── Additional Wayfinder Patterns ──

export interface FollowUpItem {
  id: string;
  text: string;
  icon?: ReactNode;
  category?: string;
}

export interface FollowUpProps {
  followUps: FollowUpItem[];
  onSelect: (followUp: FollowUpItem) => void;
  variant?: "chip" | "list" | "button";
  title?: string;
  maxVisible?: number;
}

export interface TemplateVariable {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "select" | "number";
  options?: { label: string; value: string }[];
  defaultValue?: string;
}

export interface TemplateItem {
  id: string;
  name: string;
  description?: string;
  icon?: ReactNode;
  category?: string;
  template: string;
  variables?: TemplateVariable[];
}

export interface TemplatesProps {
  templates: TemplateItem[];
  onSelect: (
    template: TemplateItem,
    variables?: Record<string, string>,
  ) => void;
  layout?: "grid" | "list";
  columns?: 2 | 3 | 4;
  searchable?: boolean;
  groupByCategory?: boolean;
}

export interface GalleryItem {
  id: string;
  type: "image" | "text" | "card";
  src?: string;
  alt?: string;
  content?: string;
  title?: string;
  metadata?: Record<string, unknown>;
  selected?: boolean;
}

export interface GalleryProps {
  items: GalleryItem[];
  onSelect?: (item: GalleryItem) => void;
  onLoadMore?: () => void;
  columns?: 2 | 3 | 4;
  selectable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
}

// ── Additional Tuner Patterns ──

export interface AttachmentItem {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
  previewUrl?: string;
  status?: "uploading" | "complete" | "error";
  progress?: number;
}

export interface AttachmentsProps {
  attachments: AttachmentItem[];
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
  maxFiles?: number;
  maxSize?: number;
  acceptedTypes?: string[];
  showPreview?: boolean;
  variant?: "compact" | "full";
}

export interface FilterOption {
  id: string;
  label: string;
  value: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: "checkbox" | "radio" | "range" | "select";
  options?: FilterOption[];
  min?: number;
  max?: number;
  step?: number;
}

export interface FiltersProps {
  groups: FilterGroup[];
  values: Record<string, unknown>;
  onChange: (groupId: string, value: unknown) => void;
  onClear?: () => void;
  layout?: "vertical" | "horizontal" | "popover";
  title?: string;
}

export interface ConnectorSource {
  id: string;
  name: string;
  type?: "file" | "url" | "database" | "api" | "knowledge-base";
  status: "connected" | "syncing" | "error" | "disconnected";
  description?: string;
  lastSyncedAt?: Date;
}

export interface ConnectorsProps {
  sources: ConnectorSource[];
  onConnect: (sourceId: string) => void;
  onDisconnect: (sourceId: string) => void;
  onSync?: (sourceId: string) => void;
  title?: string;
  variant?: "list" | "cards";
}

// ── Additional Governor Patterns ──

export interface ActionPlanStep {
  id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed" | "failed" | "skipped";
  substeps?: ActionPlanStep[];
  estimatedDuration?: string;
  tool?: string;
}

export interface ActionPlanProps {
  steps: ActionPlanStep[];
  title?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onStepClick?: (stepId: string) => void;
  editable?: boolean;
  showEstimates?: boolean;
}

// ── Additional Prompt Action Patterns ──

export interface AutoFillSuggestion {
  id: string;
  text: string;
  matchScore?: number;
  source?: string;
}

export interface AutoFillProps {
  suggestions: AutoFillSuggestion[];
  onSelect: (suggestion: AutoFillSuggestion) => void;
  onQueryChange?: (query: string) => void;
  query?: string;
  isLoading?: boolean;
  placeholder?: string;
  maxSuggestions?: number;
  highlightMatch?: boolean;
}

export interface SummaryProps {
  content: string;
  originalLength?: number;
  summaryLength?: number;
  onRegenerate?: () => void;
  onCopy?: () => void;
  onExpand?: () => void;
  isGenerating?: boolean;
  title?: string;
  variant?: "card" | "inline" | "collapsible";
}

// ── Batch 2 Wayfinder Patterns ──

export interface InitialCtaAction {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface InitialCtaProps {
  title: string;
  subtitle?: string;
  actions: InitialCtaAction[];
  onAction: (action: InitialCtaAction) => void;
  variant?: "centered" | "cards" | "minimal";
}

export interface NudgeItem {
  id: string;
  message: string;
  type?: "tip" | "reminder" | "suggestion";
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export interface NudgesProps {
  nudges: NudgeItem[];
  onDismiss?: (id: string) => void;
  variant?: "toast" | "inline" | "banner";
  position?: "top" | "bottom";
  maxVisible?: number;
}

export interface PromptDetail {
  id: string;
  label: string;
  value: string;
  type?: "text" | "badge" | "link";
  url?: string;
}

export interface PromptDetailsProps {
  prompt: string;
  details: PromptDetail[];
  timestamp?: Date;
  model?: string;
  tokenCount?: number;
  variant?: "card" | "inline" | "popover";
}

export interface RandomizeProps {
  onRandomize: () => void;
  isRandomizing?: boolean;
  currentSeed?: string;
  onSeedChange?: (seed: string) => void;
  showSeed?: boolean;
  label?: string;
  variant?: "button" | "icon" | "fab";
}

// ── Batch 2 Prompt Action Patterns ──

export interface ExpandProps {
  content: string;
  onExpand: () => void;
  expandedContent?: string;
  isExpanding?: boolean;
  title?: string;
  variant?: "button" | "inline" | "accordion";
}

export interface TransformOption {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface TransformProps {
  content: string;
  options: TransformOption[];
  onTransform: (optionId: string) => void;
  transformedContent?: string;
  isTransforming?: boolean;
  title?: string;
  variant?: "buttons" | "dropdown" | "toolbar";
}

export interface InlineActionItem {
  id: string;
  label: string;
  icon?: ReactNode;
  type?: "primary" | "secondary" | "danger";
}

export interface InlineActionProps {
  actions: InlineActionItem[];
  onAction: (actionId: string) => void;
  content?: string;
  variant?: "toolbar" | "contextual" | "floating";
  size?: "small" | "medium";
}

export interface ChainedActionStep {
  id: string;
  label: string;
  description?: string;
  status?: "idle" | "active" | "completed" | "error";
  result?: string;
}

export interface ChainedActionProps {
  steps: ChainedActionStep[];
  onExecute: () => void;
  onStepClick?: (stepId: string) => void;
  isExecuting?: boolean;
  title?: string;
  variant?: "linear" | "branching";
}

// ── Batch 2 Trust Builder Patterns ──

export interface DataOwnershipItem {
  id: string;
  dataType: string;
  description?: string;
  retention?: string;
  deletable?: boolean;
}

export interface DataOwnershipProps {
  items: DataOwnershipItem[];
  onDelete?: (id: string) => void;
  onExport?: () => void;
  onDeleteAll?: () => void;
  title?: string;
  variant?: "list" | "card" | "table";
}

export interface FootprintEntry {
  id: string;
  action: string;
  timestamp: Date;
  model?: string;
  inputPreview?: string;
  outputPreview?: string;
  metadata?: Record<string, unknown>;
}

export interface FootprintsProps {
  entries: FootprintEntry[];
  onEntryClick?: (id: string) => void;
  onClear?: () => void;
  title?: string;
  maxVisible?: number;
  showTimestamps?: boolean;
  variant?: "timeline" | "list" | "compact";
}

// ── Batch 3 Prompt Action Patterns ──

export interface DescribeDetail {
  id: string;
  label: string;
  value: string;
  type?: "text" | "badge" | "code" | "json";
}

export interface DescribeProps {
  output: string;
  details: DescribeDetail[];
  inferredPrompt?: string;
  model?: string;
  seed?: string;
  parameters?: Record<string, unknown>;
  onReuse?: (prompt: string) => void;
  onCopy?: () => void;
  title?: string;
  variant?: "panel" | "popover" | "inline";
}

export interface InpaintingRegion {
  id: string;
  label?: string;
  selected?: boolean;
}

export interface InpaintingProps {
  content: string;
  regions: InpaintingRegion[];
  onRegionSelect: (regionId: string) => void;
  onApply: (regionId: string, prompt: string) => void;
  selectedRegionId?: string;
  isProcessing?: boolean;
  prompt?: string;
  onPromptChange?: (prompt: string) => void;
  title?: string;
  variant?: "brush" | "segment" | "inline";
}

export interface MadlibsVariable {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "select" | "number" | "textarea";
  options?: { label: string; value: string }[];
  required?: boolean;
  defaultValue?: string;
}

export interface MadlibsProps {
  template: string;
  variables: MadlibsVariable[];
  values?: Record<string, string>;
  onChange: (variableId: string, value: string) => void;
  onSubmit: (values: Record<string, string>) => void;
  title?: string;
  description?: string;
  isGenerating?: boolean;
  showPreview?: boolean;
  variant?: "form" | "inline" | "wizard";
}

export interface RestructureOption {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface RestructureProps {
  content: string;
  options: RestructureOption[];
  onRestructure: (optionId: string) => void;
  restructuredContent?: string;
  isProcessing?: boolean;
  showDiff?: boolean;
  title?: string;
  variant?: "buttons" | "slider" | "presets";
}

export interface RestyleOption {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  preview?: string;
}

export interface RestyleProps {
  content: string;
  options: RestyleOption[];
  onRestyle: (optionId: string) => void;
  restyledContent?: string;
  isProcessing?: boolean;
  intensity?: number;
  onIntensityChange?: (value: number) => void;
  title?: string;
  variant?: "presets" | "gallery" | "slider";
}

export interface SynthesisSource {
  id: string;
  title: string;
  content: string;
  url?: string;
  relevance?: number;
}

export interface SynthesisInsight {
  id: string;
  text: string;
  confidence?: number;
  sourceIds: string[];
  type?: "fact" | "inference" | "theme";
}

export interface SynthesisProps {
  sources: SynthesisSource[];
  insights: SynthesisInsight[];
  onSourceClick?: (sourceId: string) => void;
  onRegenerate?: () => void;
  isProcessing?: boolean;
  title?: string;
  showSources?: boolean;
  showConfidence?: boolean;
  variant?: "aggregated" | "comparative" | "thematic";
}

// ── Blocks ──

/**
 * Chat composer block: Open Input, Attachments, Modes, Model Management and
 * Prompt Enhancer. Presentational and controlled: it renders what it is given
 * and reports user actions through callbacks.
 */
export interface ChatComposerProps {
  /** The prompt text. */
  value: string;
  onChange: (value: string) => void;
  onSend: (prompt: string) => void;
  isLoading?: boolean;
  placeholder?: string;
  attachments: AttachmentItem[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  modes: ModeOption[];
  selectedModeId: string;
  onModeChange: (modeId: string) => void;
  models: ModelInfo[];
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  /** The suggested rewrite of `value`, once the parent has produced one. */
  enhancedPrompt?: string;
  isEnhancing?: boolean;
  /** Asks the parent to rewrite the prompt; the result comes back as `enhancedPrompt`. */
  onEnhance: (prompt: string) => void;
}

/**
 * Chat welcome block: the empty state before the first message. Initial CTA,
 * Suggestions, Templates and Disclosure. Presentational and controlled.
 */
export interface ChatWelcomeProps {
  title: string;
  subtitle?: string;
  /** The main calls to action, such as "Start a chat". */
  actions: InitialCtaAction[];
  onAction: (action: InitialCtaAction) => void;
  suggestions: StarterPrompt[];
  onSelectSuggestion: (prompt: StarterPrompt) => void;
  templates: TemplateItem[];
  onSelectTemplate: (
    template: TemplateItem,
    variables?: Record<string, string>,
  ) => void;
  /** The model named in the AI disclosure. */
  model?: string;
}

/**
 * Chat response block: one assistant message. Stream of Thought, Citation,
 * Regenerate, Caveat and Follow-up. Presentational and controlled.
 */
export interface ChatResponseProps {
  /** The answer text. */
  content: string;
  /** The reasoning behind the answer. */
  steps: ThoughtStep[];
  isStreaming?: boolean;
  citations: CitationItem[];
  onRegenerate: () => void;
  isRegenerating?: boolean;
  /** A warning about the answer, such as its limits. Hidden when unset. */
  caveat?: string;
  followUps: FollowUpItem[];
  onSelectFollowUp: (followUp: FollowUpItem) => void;
}

/**
 * Agent plan review block: approve what the agent will do. Action Plan, Cost
 * Estimate, Consent and Controls. Presentational and controlled.
 */
export interface AgentPlanReviewProps {
  title?: string;
  /** The steps the agent proposes to take. */
  steps: ActionPlanStep[];
  onStepClick?: (stepId: string) => void;
  /** What running the plan is expected to cost. */
  breakdown: CostBreakdown;
  currency?: string;
  /** What the user is asked to allow before the agent starts. */
  consentItems: ConsentItem[];
  /** Called with the ids of the allowed consent items when the user approves. */
  onApprove: (acceptedIds: string[]) => void;
  onReject: () => void;
  /** What the agent may do while it runs. */
  controls: ControlCapability[];
  onToggleControl: (controlId: string, enabled: boolean) => void;
}

/**
 * Agent run progress block: watch and steer a running task. Stream of Thought,
 * Verification, Controls and Footprints. Presentational and controlled.
 */
export interface AgentRunProgressProps {
  /** What the agent is thinking and doing right now. */
  steps: ThoughtStep[];
  isStreaming?: boolean;
  /** Claims the agent made, with how far each is verified. */
  claims: VerificationClaim[];
  onRunVerification?: () => void;
  onSelectClaim?: (claimId: string) => void;
  /** What the agent may do; the user can change it mid-run. */
  controls: ControlCapability[];
  onToggleControl: (controlId: string, enabled: boolean) => void;
  /** The actions the agent has taken so far. */
  entries: FootprintEntry[];
  onEntryClick?: (entryId: string) => void;
  onClearEntries?: () => void;
}

/**
 * Agent memory panel block: what the agent knows and keeps. Memory, Data
 * Ownership and Incognito Mode. Presentational and controlled.
 */
export interface AgentMemoryPanelProps {
  memories: MemoryEntry[];
  onEditMemory: (memoryId: string, value: string) => void;
  onDeleteMemory: (memoryId: string) => void;
  /** The kinds of data the agent stores about the user. */
  dataItems: DataOwnershipItem[];
  onDeleteData: (dataId: string) => void;
  onExportData: () => void;
  onDeleteAllData: () => void;
  /** Whether the agent is working without saving anything. */
  incognito: boolean;
  onToggleIncognito: (enabled: boolean) => void;
  onEndIncognitoSession?: () => void;
  incognitoDescription?: string;
  /** What happens to data when the incognito session ends. */
  retentionNotice?: string;
}

/**
 * Writing inline toolbar block: act on selected text. Inline Action,
 * Transform, Expand, Summary and Restyle. Presentational and controlled.
 */
export interface WritingInlineToolbarProps {
  /** The passage the user selected in the editor. */
  selectedText: string;
  /** Quick actions on the selection, such as copy or delete. */
  actions: InlineActionItem[];
  onAction: (actionId: string) => void;
  /** Ways to rewrite the selection, such as shorter or more formal. */
  transformOptions: TransformOption[];
  onTransform: (optionId: string) => void;
  transformedText?: string;
  isTransforming?: boolean;
  onExpand: () => void;
  expandedText?: string;
  isExpanding?: boolean;
  /** A short summary of the selection. */
  summary: string;
  onRegenerateSummary?: () => void;
  onCopySummary?: () => void;
  isSummarizing?: boolean;
  /** Writing styles the selection can be rewritten in. */
  restyleOptions: RestyleOption[];
  onRestyle: (optionId: string) => void;
  restyledText?: string;
  isRestyling?: boolean;
}

/**
 * Writing style panel block: set how the tool writes. Voice and Tone, Preset
 * Styles and Saved Styles. Presentational and controlled.
 */
export interface WritingStylePanelProps {
  /** Voice and tone sliders; each axis carries its own value. */
  axes: VoiceToneAxis[];
  onChangeAxis: (axisId: string, value: number) => void;
  presets: PresetStyle[];
  selectedPresetId?: string;
  onApplyPreset: (presetId: string, values: Record<string, unknown>) => void;
  savedStyles: SavedStyleItem[];
  selectedStyleId?: string;
  onSelectStyle: (styleId: string) => void;
  onSaveStyle: (name: string) => void;
  onDeleteStyle?: (styleId: string) => void;
}

/**
 * Writing draft compare block: pick between versions of a text. Variations,
 * Draft Mode and Branches. Presentational and controlled.
 */
export interface WritingDraftCompareProps {
  /** Alternative takes on the same passage, side by side. */
  variations: VariationItem[];
  selectedVariationId?: string;
  onSelectVariation: (variationId: string) => void;
  /** The saved versions of the document, oldest first. */
  drafts: DraftItem[];
  activeDraftId?: string;
  onSelectDraft: (draftId: string) => void;
  onRevertToDraft: (draftId: string) => void;
  onBranchFromDraft?: (draftId: string) => void;
  /** The lines of editing the document has split into. */
  branches: BranchItem[];
  activeBranchId?: string;
  onSelectBranch: (branchId: string) => void;
  onCreateBranch: (fromBranchId: string) => void;
}

/**
 * Research query bar block: ask with scope. Open Input, Filters, Connectors
 * and Modes. Presentational and controlled.
 */
interface ResearchQueryBarBaseProps {
  placeholder?: string;
  onSubmit: (query: string) => void;
  isSearching?: boolean;
  /** Ways to narrow the search, such as date range or source type. */
  filterGroups: FilterGroup[];
  filterValues: Record<string, unknown>;
  onChangeFilter: (groupId: string, value: unknown) => void;
  onClearFilters?: () => void;
  /** The places the research can search. */
  connectors: ConnectorSource[];
  onConnect: (sourceId: string) => void;
  onDisconnect: (sourceId: string) => void;
  onSyncConnector?: (sourceId: string) => void;
  /** How deep to go, such as quick answer or deep research. */
  modes: ModeOption[];
  selectedModeId: string;
  onModeChange: (modeId: string) => void;
}

/** Controlled: pass `query` with `onQueryChange`. Uncontrolled: pass neither. */
export type ResearchQueryBarProps = ResearchQueryBarBaseProps &
  (
    | {
        /** The question being typed. Leave unset for the field to keep its own text. */
        query: string;
        onQueryChange: (query: string) => void;
      }
    | { query?: undefined; onQueryChange?: (query: string) => void }
  );

/**
 * Research answer block: a sourced answer. Synthesis, Citation, Caveat and
 * Follow-up. Presentational and controlled.
 */
export interface ResearchAnswerProps {
  /** The material the answer was drawn from. */
  sources: SynthesisSource[];
  /** The findings, each linked to the sources behind it. */
  insights: SynthesisInsight[];
  onSourceClick?: (sourceId: string) => void;
  onRegenerate?: () => void;
  isProcessing?: boolean;
  /** The passages quoted in the answer. */
  citations: CitationItem[];
  /** What the reader should keep in mind, such as gaps or low confidence. */
  caveat: string;
  /** Questions that dig further into the answer. */
  followUps: FollowUpItem[];
  onSelectFollowUp: (followUp: FollowUpItem) => void;
}

/**
 * Research sources block: inspect and check sources. References,
 * Verification and Footprints. Presentational and controlled.
 */
export interface ResearchSourcesProps {
  references: ReferenceItem[];
  onSelectReference?: (referenceId: string) => void;
  onRemoveReference?: (referenceId: string) => void;
  /** Claims from the answer, each with how well its source backs it. */
  claims: VerificationClaim[];
  onRunVerification?: () => void;
  onSelectClaim?: (claimId: string) => void;
  /** The searches and lookups behind the answer. */
  footprints: FootprintEntry[];
  onFootprintClick?: (entryId: string) => void;
  onClearFootprints?: () => void;
}

// ── Screens ──

/** One conversation in the Chat assistant screen's sidebar. */
export interface ChatAssistantConversation {
  id: string;
  title: string;
}

/**
 * One message in the thread. The fields after `content` apply to assistant
 * messages only; they feed that message's Chat response block.
 */
export interface ChatAssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  steps?: ThoughtStep[];
  isStreaming?: boolean;
  citations?: CitationItem[];
  isRegenerating?: boolean;
  caveat?: string;
  followUps?: FollowUpItem[];
}

/**
 * Chat assistant screen: a conversation sidebar, the thread and the composer,
 * built from the Chat welcome, Chat response and Chat composer blocks. One
 * component that fills its container, with no routing. Presentational and
 * controlled.
 */
export interface ChatAssistantProps {
  conversations: ChatAssistantConversation[];
  activeConversationId?: string;
  onSelectConversation: (conversationId: string) => void;
  onNewConversation: () => void;
  /** The thread. While it is empty the screen shows the welcome instead. */
  messages: ChatAssistantMessage[];
  welcome: ChatWelcomeProps;
  composer: ChatComposerProps;
  onRegenerate: (messageId: string) => void;
  onSelectFollowUp: (messageId: string, followUp: FollowUpItem) => void;
}

/**
 * Agent workspace screen: review a plan, watch the run and manage what the
 * agent remembers, built from the Agent plan review, Agent run progress and
 * Agent memory panel blocks. One component that fills its container, with no
 * routing. Presentational and controlled.
 */
export interface AgentWorkspaceProps {
  /** The task the agent is working on, shown above the blocks. */
  taskTitle: string;
  planReview: AgentPlanReviewProps;
  runProgress: AgentRunProgressProps;
  memoryPanel: AgentMemoryPanelProps;
}

/**
 * Writing editor screen: write in the middle, act on a selection, set the
 * style and compare drafts, built from the Writing inline toolbar, Writing
 * style panel and Writing draft compare blocks. One component that fills its
 * container, with no routing. Presentational and controlled.
 */
export interface WritingEditorProps {
  documentTitle: string;
  /** The text being written. */
  content: string;
  onContentChange: (content: string) => void;
  inlineToolbar: WritingInlineToolbarProps;
  stylePanel: WritingStylePanelProps;
  draftCompare: WritingDraftCompareProps;
}

/**
 * Research assistant screen: ask a question, read a sourced answer and check
 * the sources, built from the Research query bar, Research answer and
 * Research sources blocks. One component that fills its container, with no
 * routing. Presentational and controlled.
 */
export interface ResearchAssistantProps {
  queryBar: ResearchQueryBarProps;
  answer: ResearchAnswerProps;
  sources: ResearchSourcesProps;
}
