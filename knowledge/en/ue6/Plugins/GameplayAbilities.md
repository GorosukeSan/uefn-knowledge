# GameplayAbilities (GAS): abilities, effects and attributes (UE6)

> Summary: Cooldowns are detected through tags granted by a GameplayEffect. GE features are split into GE components and writing to the old properties has no effect. An ability that never calls `CommitAbility` and `EndAbility` costs nothing and stays active.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified in the editor and Standalone PIE. Network replication and prediction were not tested.

## What it does

| Part | Role |
|---|---|
| AbilitySystemComponent (ASC) | The front door: granting and activating abilities, applying effects, tags, attributes |
| GameplayAbility | What to do: activation conditions, cost, cooldown |
| GameplayEffect (GE) | Data that changes attributes and tags reversibly |
| AttributeSet | float attributes (BaseValue and CurrentValue) |
| GameplayCue | Visuals and sound, invoked by `GameplayCue.*` tags |
| AbilityTask | Asynchronous work inside an ability (wait, montage, movement) |

The plugin is released and disabled by default (it may be enabled through dependencies).

## How to use it

### The minimal flow

1. Grant with `GiveAbility` on the server.
2. Activate with `TryActivateAbility` (or the tag-based version).
3. Inside `ActivateAbility` always call `CommitAbility` (applies cost and cooldown), and call `EndAbility` when done. If it fails, leave through EndAbility.

Example of the calling side (Unverified).

```cpp
void UMyDashAbility::ActivateAbility(const FGameplayAbilitySpecHandle Handle,
    const FGameplayAbilityActorInfo* ActorInfo,
    const FGameplayAbilityActivationInfo ActivationInfo,
    const FGameplayEventData* TriggerEventData)
{
    // Remember whether cost and cooldown were committed, and leave through one EndAbility
    const bool bPaid = CommitAbility(Handle, ActorInfo, ActivationInfo);
    if (bPaid)
    {
        // start the movement and so on here
    }
    const bool bReplicate = true;
    EndAbility(Handle, ActorInfo, ActivationInfo, bReplicate, /*bWasCancelled=*/ !bPaid);
}
```

For players it is recommended to put the ASC on PlayerState rather than on the Pawn, which is destroyed on death. Link owner and avatar with `InitAbilityActorInfo`.

### Authoring a GameplayEffect

- Duration: `Instant` (changes BaseValue), `HasDuration`, `Infinite`
- Operations: `AddBase`, `MultiplyAdditive` (summed before multiplying: 10% and 30% give 40%), `MultiplyCompound`, `AddFinal`, `Override`
- Magnitude: constant or curve, attribute-based, calculation class, or `SetByCaller` (passed by tag later)
- Granted tags, requirements, immunity and additional effects are configured by adding GE components
- Stacking is `AggregateBySource` / `AggregateByTarget` with a limit (not for Instant)

To add a component from Python, load the class with `load_class`, create it with `new_object` using the GE CDO as `outer`, and put it into `ge_components`. Writing to the old properties of a new GE is reset to empty on save (Checked in the editor).

### Cooldown and cost

- A cooldown is a `HasDuration` GE that **must grant a tag** (for example `Cooldown.Dash`). Only the presence of that tag is checked.
- A cost is an Instant GE. Activation fails if applying it would drive the attribute negative (Checked in the editor).

### MCP tools

With the Experimental GASToolsets enabled you can inspect attributes, effects and tags of running actors, list AttributeSets, create ability Blueprints and GameplayCues and add cue tags (Checked in the editor). There is no tool to create a GE. Write tools are meant to be called with the user's permission.

## How it works

- Replication modes are `Full` (default), `Mixed` (full to the owner, only tags and cues to others; for players) and `Minimal` (for AI; do not use on an ASC with an owner).
- Prediction is valid only within the first call of activation. GE application, tags, attribute modifiers, cues and montages are predicted; Executions, GE removal, periodic effects and meta attributes are not.
- Put transient values such as damage into a non-replicated meta attribute and apply it to the real attribute in `PostGameplayEffectExecute`. Clamping in `PreAttributeChange` does not fix Base, so clamp after Execute too.
- Since 5.5 `NonInstanced` and replicated variables on abilities are deprecated; use Reliable RPCs and similar instead.
- In 5.7-5.9 APIs changed for creating handles and specifying tag replication.

## Pitfalls

- The default InstancingPolicy is `InstancedPerExecution`. `InstancedPerActor` is easier to work with (variables persist, so reset them in EndAbility).
- An empty Blueprint ability calls neither `CommitAbility` nor `EndAbility` and stays active (Checked in the editor).
- After changing a Blueprint CDO from Python, recompile; otherwise instances were created with old values (Checked in the editor).
- Fields of `FGameplayModifierInfo` cannot be set with Python `set_editor_property`; use `import_text` (Checked in the editor).
- The handle of an Instant GE returns false from `IsValid()`; check `WasSuccessfullyApplied()`.
- SetByCaller values are not copied to additional effects by default (`bOnApplicationCopyDataFromOriginalSpec`).
- Put cue start logic in OnBecomeRelevant / OnCeaseRelevant; OnBurst can be missed by late joiners.

## Related

- [EnhancedInput](EnhancedInput.md)
- [Iris](Iris.md)
- [Niagara](Niagara.md)
