# 01 Verse language — index

Verse language rules and pitfalls. Each page starts with a summary and the UEFN version it applies to. To start from an error number, open [Compile error numbers and workarounds](CompileErrorCodes.md).

## Failure, transactions and effects
- [Rollback in failure contexts](FailableRollback.md) (do not call side effects inside an if condition or not)
- [Atomic updates with transactions](AtomicTransactions.md) (commit consume + grant together)
- [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md) (avoiding error 3512)
- [How to build `<localizes>` messages and their constraints](LocalizedMessages.md)
- [Small idioms for failable expressions](FailableIdioms.md) (logic conversion, defaults, map operations, change detection)
- [Returning success and reason](OutcomeTypes.md) (result / enum / option over logic)

## Syntax, values and types
- [Control-flow pitfalls](ControlFlowPitfalls.md) (binding scope, case exhaustiveness, for and loop)
- [Pitfalls in comparison, numbers and strings](EqualityAndNumericPitfalls.md) (expressions that compile but always fail)
- [Rules for values vs. references, mutability and containers](MutabilityAndContainers.md) (array / map / option / tuple)
- [Overload rules](OverloadRules.md) (combinations of types that cannot be told apart)
- [Converting between the two SpatialMath families](SpatialMathTypes.md) (/UnrealEngine.com/Temporary and /Verse.org)

## Classes, types and names
- [Class initialization](ClassInitialization.md) (field initializers, block, archetypes, constructors)
- [Rules for inheritance, override, super and shadowing](InheritanceAndOverride.md)
- [Class and type design](ClassAndTypeDesign.md) (castable keys, concrete, template method, inheritance constraints)
- [Access specifiers](AccessSpecifiers.md) (default is internal, separating read and write, visibility along the whole path)
- [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)
- [Compatibility rules after publishing](PublishCompatibilityRules.md) (deletion, renaming, effects, specifiers)

## Concurrency and events
- [Concurrency rules](ConcurrencyRules.md) (race / rush / sync / branch / spawn and cancellation)
- [Using race / sync / branch and where they bite](RaceSyncBranch.md)
- [Semantics of event and task](EventAndTaskSemantics.md) (Signal is not queued)
- [Waiting on your own events](CustomEventsAndAwaitLoops.md) (Await loops and v43 Subscribe) and bridging from non-suspends handlers
- [Managing the cancelable from Subscribe](SubscriptionLifecycle.md) (preventing double subscriptions)
- [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md)
- [Centralizing cleanup with defer](DeferCleanup.md)
- [Same-frame processing order and when to use Sleep](FrameTimingAndSleep.md)
- [timer and playable](TimerAndPlayable.md) (the v43 standard timer and playback interface)

## Persistence (save data)
- [Reading, writing and changing the schema of save data](SaveDataPatterns.md) (persistable)
- [Requirements for persistable types and rules for schema changes](PersistableTypeRules.md)
- [Choosing a weak_map key](WeakMapScopes.md) (player is persistent, session is runtime)

## Builds, conventions, APIs and version migration
- [Compile error numbers and workarounds](CompileErrorCodes.md) (quick reference)
- [Runtime symptoms and their causes](RuntimeSymptoms.md) (quick reference)
- [Verse coding conventions](CodingConventions.md) (checklist)
- [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md)
- [Verse API migration when updating UEFN versions](VersionMigration.md)
- [Processing time by way of writing in Verse](VersePerformancePatterns.md) (measured on VerseVM and BPVM)
- [BPVM and VerseVM](VerseVmAndBpvm.md) (how the two Verse runtimes differ)
