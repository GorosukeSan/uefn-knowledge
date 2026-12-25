# 05 Tooling and AI workflows — index

Editor automation with UEFN MCP and Python, safe build / save / revision-control procedures, and how to work with AI. To choose a tool, start with [Order for deciding how to automate](AutomationDecisionPolicy.md); for what MCP can do, see [What MCP can and cannot do](McpCapabilityMatrix.md).

## Choosing automation and safety
- [Order for deciding how to automate](AutomationDecisionPolicy.md) (MCP → UEFN Python → human editor work)
- [Safety rules for building automation tools and GUIs](AutomationToolSecurity.md)

## MCP
- [What MCP can and cannot do](McpCapabilityMatrix.md) (reference table)
- [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md)
- [Verifying MCP writes](McpWriteVerification.md) (read-back, delayed re-read, save check)
- [MCP tool read/write behaviours that are easy to misread](McpToolBehaviorQuirksV43.md) (additions for v43.00-v43.12)
- [Quirks of MCP entity / actor / asset operations](McpEntityAndActorQuirks.md)
- [MCP write support per @editable type](McpEditableTypeMatrix.md) (measured on v43.00)
- [Designing @editable fields that MCP can set](McpFriendlyEditableDesign.md) (device references, arrays, avoiding nesting)
- [Driving a running session over MCP with an inbox, and the levels of verification](McpInboxForRunningSession.md)
- [Save the Toolset Registry schema instead of guessing tool names and arguments](ToolsetRegistrySchemaSnapshot.md)

## Building and capturing with MCP
- [Building a Widget Blueprint (UMG) through MCP: procedure and pitfalls](McpUmgWidgetWorkflow.md)
- [Quirks when building and capturing Niagara through MCP](McpNiagaraAuthoringQuirks.md)
- [Verifying placement and appearance with MCP image capture](VisualReviewWithMcpCapture.md)
- [Making transparent-background icons by capturing through MCP](TransparentIconCapture.md)
- [PCG and Scene Graph](PcgAndSceneGraph.md) (PCG makes the visuals; logic lives on separate entities)
- [Driving Canvas](McpCanvasCards.md) (generative AI cards) via MCP: lightening generated meshes and tidying UVs

## Python in UEFN
- [UEFN Python basics and constraints](UefnPythonBasics.md)
- [A pattern for Python scripts that change a level](PythonEditScriptPattern.md) (preview/apply, preflight, single transaction, idempotent)
- [Avoiding deadlocks between in-UEFN Python and MCP](PythonMcpDeadlockAvoidance.md) (running a Tkinter GUI)
- [Unreal Python editor automation APIs](UnrealPythonEditorAutomationApis.md) (subsystems, asset registry, AssetTools, Undo, progress, async) and pitfalls with threads / GC / saving
- [How Unreal Python maps reflection](UnrealPythonReflectionModel.md) (types, reading and writing properties, containers, making types in Python)
- [UEFN's Python environment](UnrealPythonPluginInternals.md) (sys.path, startup scripts, ways to pass code, stubs, what the unreal module has)
- [Constraints and procedures when handling Sequencer and animation with Python](SequencerAndAnimationPython.md)
- [Spreadsheet (CSV) → JSON → level pipeline](CsvToLevelDataPipeline.md)

## Builds, saving and revision control
- [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md)
- [Where to see error logs, and an index by log message](ErrorLogIndex.md)
- [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md)
- [Why a check-in stops](CheckinBlockersAndValidation.md) (someone else's checkout, World Partition validation, unregistered files)
- [Detecting and recovering from entities that arrive with all Verse components gone after sync or merge](StrippedVerseComponentsAfterMerge.md)

## Level and asset housekeeping
- [Naming convention for mechanisms and entities referenced from Verse](DeviceNamingConvention.md)
- [Editor operation tips](EditorOperationTips.md) (duplicating, launch options, placement, Content Browser)
- [Editor launch parameters and migrating assets between UE and UEFN](EditorLaunchAndMigration.md)
- [Semantic Search](SemanticSearchContentBrowser.md) (AI search in the Content Browser)
- [Using assets from a separately managed folder in Verse](DesignerAssetModuleExposure.md) (expose with a module declaration, do not move)
- [Survey the real values of `@editable` fields placed in the level and remove unused settings and features](EditableValueSurveyAndRemoval.md)
- [Procedure to remove experimental / deprecated APIs from code and the level](ExperimentalApiRemovalProcedure.md)

## Safe changes and verification
- [Safety principles for migration, deletion and rollback](AiSafeChangeAndDeletion.md)
- [Verification without a live session](LogicVerificationWithoutPlaytest.md) (thought simulation + editor cross-check + log design for on-device runs)
- [Narrowing specifiers as far as possible](SpecifierNarrowingWorkflow.md) (narrow in bulk, let the compiler send back)
- [Island memory budget, profilers, streaming and draw calls](PerformanceMemoryAndProfiling.md)
- [Switching "Use Verse VM" and checking which VM ran](UseVerseVmOption.md)
- [Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md) (feature IDs, versions, rejection, approval)
- [Turning markers and pending decisions into a review UI with a VS Code extension](AiReviewVsCodeExtension.md) (design)
- [Structuring project documents for AI](AiKnowledgeDocsStructure.md) (three-layer instructions, priority, level tree, class header comments)
- [Health audit of an AI-assisted project](AiProjectHealthAudit.md) (metrics, how to count, how to read)
- [Standard AI work records](AiWorkRecordFormat.md) (per-request records, pending decisions, self-review, handover Todo)
