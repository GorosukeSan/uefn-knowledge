# 01 Verse language — index

Verse language rules and pitfalls. Each page starts with a summary and the UEFN version it applies to. To start from an error number, open [CompileErrorCodes](CompileErrorCodes.md).

## Failure, transactions and effects
- [FailableRollback](FailableRollback.md) — Rollback in failure contexts (do not call side effects inside an if condition or not)
- [AtomicTransactions](AtomicTransactions.md) — Atomic updates with transactions (commit consume + grant together)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) — Effect specifiers and no_rollback (avoiding error 3512)
- [LocalizedMessages](LocalizedMessages.md) — How to build `<localizes>` messages and their constraints
- [FailableIdioms](FailableIdioms.md) — Small idioms for failable expressions (logic conversion, defaults, map operations, change detection)
- [OutcomeTypes](OutcomeTypes.md) — Returning success and reason (result / enum / option over logic)

## Syntax, values and types
- [ControlFlowPitfalls](ControlFlowPitfalls.md) — Control-flow pitfalls (binding scope, case exhaustiveness, for and loop)
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md) — Pitfalls in comparison, numbers and strings (expressions that compile but always fail)
- [MutabilityAndContainers](MutabilityAndContainers.md) — Rules for values vs. references, mutability and containers (array / map / option / tuple)
- [OverloadRules](OverloadRules.md) — Overload rules (combinations of types that cannot be told apart)
- [SpatialMathTypes](SpatialMathTypes.md) — Converting between the two SpatialMath families (/UnrealEngine.com/Temporary and /Verse.org)

## Classes, types and names
- [ClassInitialization](ClassInitialization.md) — Class initialization (field initializers, block, archetypes, constructors)
- [InheritanceAndOverride](InheritanceAndOverride.md) — Rules for inheritance, override, super and shadowing
- [ClassAndTypeDesign](ClassAndTypeDesign.md) — Class and type design (castable keys, concrete, template method, inheritance constraints)
- [AccessSpecifiers](AccessSpecifiers.md) — Access specifiers (default is internal, separating read and write, visibility along the whole path)
- [NameResolutionAndModules](NameResolutionAndModules.md) — Name collisions, module visibility, and unique file names
- [PublishCompatibilityRules](PublishCompatibilityRules.md) — Compatibility rules after publishing (deletion, renaming, effects, specifiers)

## Concurrency and events
- [ConcurrencyRules](ConcurrencyRules.md) — Concurrency rules (race / rush / sync / branch / spawn and cancellation)
- [RaceSyncBranch](RaceSyncBranch.md) — Using race / sync / branch and where they bite
- [EventAndTaskSemantics](EventAndTaskSemantics.md) — Semantics of event and task (Signal is not queued)
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) — Waiting on your own events (Await loops and v43 Subscribe) and bridging from non-suspends handlers
- [SubscriptionLifecycle](SubscriptionLifecycle.md) — Managing the cancelable from Subscribe (preventing double subscriptions)
- [SpawnGenerationGuard](SpawnGenerationGuard.md) — Invalidating spawned delayed work with a generation number
- [DeferCleanup](DeferCleanup.md) — Centralizing cleanup with defer
- [FrameTimingAndSleep](FrameTimingAndSleep.md) — Same-frame processing order and when to use Sleep
- [TimerAndPlayable](TimerAndPlayable.md) — timer and playable (the v43 standard timer and playback interface)

## Persistence (save data)
- [SaveDataPatterns](SaveDataPatterns.md) — Reading, writing and changing the schema of save data (persistable)
- [PersistableTypeRules](PersistableTypeRules.md) — Requirements for persistable types and rules for schema changes
- [WeakMapScopes](WeakMapScopes.md) — Choosing a weak_map key (player is persistent, session is runtime)

## Builds, conventions, APIs and version migration
- [CompileErrorCodes](CompileErrorCodes.md) — Compile error numbers and workarounds (quick reference)
- [RuntimeSymptoms](RuntimeSymptoms.md) — Runtime symptoms and their causes (quick reference)
- [CodingConventions](CodingConventions.md) — Verse coding conventions (checklist)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md) — Gotchas in the behaviour of APIs called from Verse
- [VersionMigration](VersionMigration.md) — Verse API migration when updating UEFN versions
- [VersePerformancePatterns](VersePerformancePatterns.md) — Processing time by way of writing in Verse (measured on VerseVM and BPVM)
- [VerseVmAndBpvm](VerseVmAndBpvm.md) — BPVM and VerseVM (how the two Verse runtimes differ)
