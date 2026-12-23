# Mass (MassEntity / MassGameplay): move many entities the data-oriented way

> Summary: In UE6 the Mass ECS core moved to the `MassCore` module. C++ code needs new includes and Build.cs entries, and old dynamic processor registration calls now do nothing. Defer structural changes with `Context.Defer()` and remember to save config assets.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
Runs hundreds to tens of thousands of objects (crowds, bullets, vehicles) as blocks of data plus per-frame processing, without actors.

| Term | Meaning |
|---|---|
| Entity | One object, just a handle (index and serial number) |
| Fragment / Tag | Per-entity data / a marker without data |
| Shared / const shared fragment | One piece of data shared by many entities (settings and the like) |
| Archetype | The set of entities with the same composition |
| Processor / Query | Per-frame logic / declares the data it needs and iterates it |
| Observer | Logic that reacts to add, remove, create and destroy |
| Trait / config asset | A bundle of fragments / an ordered list of traits used as a spawn template |

There are three layers: the ECS core (`MassCore`, no Engine dependency), the world binding (`MassEntity`) and gameplay features (`MassGameplay`, Experimental: spawning, LOD, representation, movement). AI is in `MassAI`, crowds in `MassCrowd`.

A Scene Graph entity owns a Mass entity internally once it enters the scene. Mass is mainly used there for mesh and light rendering and for applying transforms. No API to drive Mass directly from Verse was found (an inference).

## How to use it
### Enabling
`MassGameplay` is disabled by default, but it was already active because Scene Graph plugins depend on it (`Checked in the editor`). Enable `MassAI`, `MassCrowd` and `MassGameplayToolset` in the project.

### Spawning N entities without code (Checked in the editor)
1. In a config asset (`MassEntityConfigAsset`; there is no dedicated factory, use `DataAssetFactory`) add movement, velocity and debug visualization traits, then **save**.
2. For ZoneGraph, create a lane profile. There are none by default; write it under `[/Script/ZoneGraph.ZoneGraphSettings]` in the project's `Config/DefaultPlugins.ini` and restart (`DefaultZoneGraph.ini` is not read).
3. Place a `ZoneShape` and set its LaneProfile.
4. Place a `MassSpawner`, set the count and a generator, and start PIE. Without a generator nothing appears.

### Writing a processor in C++
Add `MassCore` and `MassEntity` (plus `MassCommon` / `MassSpawner` if needed) to Build.cs and include headers as `Mass/Processor.h`.

```cpp
// User-side example (unverified): regenerate health and tag entities at zero
USTRUCT() struct FDemoHealthFragment : public FMassFragment
{
    GENERATED_BODY()
    float Value = 100.f;
};
USTRUCT() struct FDemoDeadTag : public FMassTag { GENERATED_BODY() };

UCLASS() class UDemoRegenProcessor : public UMassProcessor
{
    GENERATED_BODY()
public:
    UDemoRegenProcessor() : Query(*this) {}
protected:
    virtual void ConfigureQueries(const TSharedRef<FMassEntityManager>&) override
    {
        Query.AddRequirement<FDemoHealthFragment>(EMassFragmentAccess::ReadWrite);
        Query.AddTagRequirement<FDemoDeadTag>(EMassFragmentPresence::None);
    }
    virtual void Execute(FMassEntityManager&, FMassExecutionContext& Context) override
    {
        Query.ForEachEntityChunk(Context, [](FMassExecutionContext& Chunk)
        {
            auto Healths = Chunk.GetMutableFragmentView<FDemoHealthFragment>();
            for (auto It = Chunk.CreateEntityIterator(); It; ++It)
            {
                Healths[It].Value += 5.f * Chunk.GetDeltaTimeSeconds();
                if (Healths[It].Value <= 0.f)
                {
                    // Defer structural changes
                    Chunk.Defer().AddTag<FDemoDeadTag>(Chunk.GetEntity(It));
                }
            }
        });
    }
    FMassEntityQuery Query;
};
```

For event-like reactions, send a signal with `UMassSignalSubsystem` and receive it in a subclass of `UMassSignalProcessorBase`. It is processed on the next execution, not at the moment of sending.

### Editing config assets from AI tools
`MassGameplayToolset` (Experimental, editor only) lists, adds and removes traits, sets the parent config and checks for missing pieces (`ValidateConfig`) (`Checked in the editor`).
- `AddTrait` returns the existing instance if there is one (inherited ones included). It **does not save**.
- `RemoveTrait` removes only the config's own traits; inherited ones return `false`. There is no way to clear the parent.
- Adding and removing are not available during PIE.

## How it works
- Phases are PrePhysics (default), StartPhysics, DuringPhysics, EndPhysics, PostPhysics and FrameEnd. UE6 can also register custom phases by name.
- Order comes from groups and before/after settings (overridable in ini) plus the queries' read/write requirements. Two processors writing the same fragment do not run in parallel.
- `ExecutionFlags` decides in which net modes a processor runs. Processors with no matching archetype are pruned.
- Parallelism: CVar `mass.FullyParallel`, per chunk `ParallelForEachEntityChunk`. Logic touching UObjects or rendering requires the game thread.

### Changes when porting UE5 code
- The ECS core moved to `MassCore`; old headers are forwarding headers with deprecation warnings.
- Many `FMassProcessingPhaseManager` functions are deprecated no-ops. Register dynamic processors with `RegisterDynamicProcessor` (effective from the next phase boundary).
- Declare subsystems with `UE_DECLARE_MASS_SUBSYSTEM_WRAPPER` / `UE_DEFINE_MASS_SUBSYSTEM_WRAPPER` (put the definition in a .cpp).
- Observers use `ObservedTypes` and `ObservedOperations` (`AddElement`, `RemoveElement`, `CreateEntity`, `DestroyEntity`).
- New: sparse elements, entity relations, actor-less rendering and physics (`MassEngine`), and a replication plugin for Iris.

## Pitfalls
- Do not change structure directly inside `Execute`; use `Context.Defer()`.
- Fragments must be trivially copyable (`TArray` and friends are rejected at compile time).
- A missing requirement declaration is not a compile error; it becomes a data race.
- If a processor does not run, check `ExecutionFlags`, auto registration, whether a matching archetype exists, and whether the plugin is enabled.
- Fixed-capacity navigation fragments silently drop entries over the limit.
- `MassEngine` rendering does not update unless you raise the transform-changed signal after writing a transform.
- Templates are per world. Config asset changes during PIE are not picked up.
- `MassSimpleMovementProcessor` runs in the `Avoidance` group, not Movement (`Checked in the editor`).

For debugging, in the PIE world use `mass.LogArchetypes exclude` (composition and counts) or `mass.PrintEntityFragments <index>`. `mass.debug.PrintArchetypes` also dumps the editor's huge set and is hard to read (`Checked in the editor`).

## Related
- [SmartObjects](SmartObjects.md)
- [StateTree](StateTree.md)
- [Iris](Iris.md)
