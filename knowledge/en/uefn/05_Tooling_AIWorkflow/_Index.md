# 05 Tooling and AI workflows — index

Editor automation with UEFN MCP and Python, safe build / save / revision-control procedures, and how to work with AI. To choose a tool, start with [AutomationDecisionPolicy](AutomationDecisionPolicy.md); for what MCP can do, see [McpCapabilityMatrix](McpCapabilityMatrix.md).

## Choosing automation and safety
- [AutomationDecisionPolicy](AutomationDecisionPolicy.md) — Order for deciding how to automate (MCP → UEFN Python → human editor work)
- [AutomationToolSecurity](AutomationToolSecurity.md) — Safety rules for building automation tools and GUIs

## MCP
- [McpCapabilityMatrix](McpCapabilityMatrix.md) — What MCP can and cannot do (reference table)
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) — Connection and call safety rules for UEFN MCP
- [McpWriteVerification](McpWriteVerification.md) — Verifying MCP writes (read-back, delayed re-read, save check)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) — MCP tool read/write behaviours that are easy to misread (additions for v43.00-v43.12)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md) — Quirks of MCP entity / actor / asset operations
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md) — MCP write support per @editable type (measured on v43.00)
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md) — Designing @editable fields that MCP can set (device references, arrays, avoiding nesting)
- [McpInboxForRunningSession](McpInboxForRunningSession.md) — Driving a running session over MCP with an inbox, and the levels of verification
- [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md) — Save the Toolset Registry schema instead of guessing tool names and arguments

## Building and capturing with MCP
- [McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md) — Building a Widget Blueprint (UMG) through MCP: procedure and pitfalls
- [McpNiagaraAuthoringQuirks](McpNiagaraAuthoringQuirks.md) — Quirks when building and capturing Niagara through MCP
- [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md) — Verifying placement and appearance with MCP image capture
- [TransparentIconCapture](TransparentIconCapture.md) — Making transparent-background icons by capturing through MCP
- [PcgAndSceneGraph](PcgAndSceneGraph.md) — PCG and Scene Graph (PCG makes the visuals; logic lives on separate entities)
- [McpCanvasCards](McpCanvasCards.md) — Driving Canvas (generative AI cards) via MCP: lightening generated meshes and tidying UVs

## Python in UEFN
- [UefnPythonBasics](UefnPythonBasics.md) — UEFN Python basics and constraints
- [PythonEditScriptPattern](PythonEditScriptPattern.md) — A pattern for Python scripts that change a level (preview/apply, preflight, single transaction, idempotent)
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md) — Avoiding deadlocks between in-UEFN Python and MCP (running a Tkinter GUI)
- [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) — Unreal Python editor automation APIs (subsystems, asset registry, AssetTools, Undo, progress, async) and pitfalls with threads / GC / saving
- [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md) — How Unreal Python maps reflection (types, reading and writing properties, containers, making types in Python)
- [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) — UEFN's Python environment (sys.path, startup scripts, ways to pass code, stubs, what the unreal module has)
- [SequencerAndAnimationPython](SequencerAndAnimationPython.md) — Constraints and procedures when handling Sequencer and animation with Python
- [CsvToLevelDataPipeline](CsvToLevelDataPipeline.md) — Spreadsheet (CSV) → JSON → level pipeline

## Builds, saving and revision control
- [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) — Safe procedures for Verse build, save and sync
- [ErrorLogIndex](ErrorLogIndex.md) — Where to see error logs, and an index by log message
- [RevisionControlLoreNotes](RevisionControlLoreNotes.md) — Revision control (Lore) and cautions for AI work
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md) — Why a check-in stops (someone else's checkout, World Partition validation, unregistered files)
- [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md) — Detecting and recovering from entities that arrive with all Verse components gone after sync or merge

## Level and asset housekeeping
- [DeviceNamingConvention](DeviceNamingConvention.md) — Naming convention for mechanisms and entities referenced from Verse
- [EditorOperationTips](EditorOperationTips.md) — Editor operation tips (duplicating, launch options, placement, Content Browser)
- [EditorLaunchAndMigration](EditorLaunchAndMigration.md) — Editor launch parameters and migrating assets between UE and UEFN
- [SemanticSearchContentBrowser](SemanticSearchContentBrowser.md) — Semantic Search (AI search in the Content Browser)
- [DesignerAssetModuleExposure](DesignerAssetModuleExposure.md) — Using assets from a separately managed folder in Verse (expose with a module declaration, do not move)
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md) — Survey the real values of `@editable` fields placed in the level and remove unused settings and features
- [ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md) — Procedure to remove experimental / deprecated APIs from code and the level

## Safe changes and verification
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) — Safety principles for migration, deletion and rollback
- [LogicVerificationWithoutPlaytest](LogicVerificationWithoutPlaytest.md) — Verification without a live session (thought simulation + editor cross-check + log design for on-device runs)
- [SpecifierNarrowingWorkflow](SpecifierNarrowingWorkflow.md) — Narrowing specifiers as far as possible (narrow in bulk, let the compiler send back)
- [PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md) — Island memory budget, profilers, streaming and draw calls
- [UseVerseVmOption](UseVerseVmOption.md) — Switching "Use Verse VM" and checking which VM ran
- [AiCodeUnverifiedMarkers](AiCodeUnverifiedMarkers.md) — Operating "unverified" markers for AI-generated code (feature IDs, versions, rejection, approval)
- [AiReviewVsCodeExtension](AiReviewVsCodeExtension.md) — Turning markers and pending decisions into a review UI with a VS Code extension (design)
- [AiKnowledgeDocsStructure](AiKnowledgeDocsStructure.md) — Structuring project documents for AI (three-layer instructions, priority, level tree, class header comments)
- [AiProjectHealthAudit](AiProjectHealthAudit.md) — Health audit of an AI-assisted project (metrics, how to count, how to read)
- [AiWorkRecordFormat](AiWorkRecordFormat.md) — Standard AI work records (per-request records, pending decisions, self-review, handover Todo)
