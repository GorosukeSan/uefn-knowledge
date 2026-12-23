# Building abilities: separate activation, effect and cancellation

> Summary: How to split a timed effect (heal, damage, ...) built with `ability` from `/UnrealEngine.com/Abilities`. Activation and cancellation are sent as scene_events, the effect is one entity attached as a child and removed when it ends. A custom `ability_effect_component` only works after the default component is removed.
> Applies to: UEFN v44.00 | Confidence: Build-verified (the sample is type-checked; it was not run end to end in a live session. Per-section markers take precedence)

## Problem / Background
- Managing activation, time-out and manual cancellation of effects in one device adds code that has to find which effect is running.
- The effect entity created by `Use` stays unless someone removes it.

## Solution

### 1. Split into four roles
| Role | Type | What it does |
|---|---|---|
| Signal | a subclass of `scene_event` | Sends activation and cancellation to the character entity with `SendDown` |
| Ability | a subclass of `ability(context, effect)` | Whether it can be used (`CanUse`), the values passed (`MakeContext`), the effect produced (`MakeAbility`) |
| Effect | a subclass of `ability_effect_component` | What the effect does, how long, whether it accepts cancellation (`CanCancel`) |
| Tracking | your own component | Calls `Use` on the signal, waits for `EndUseEvent` and removes the effect entity |

- `Use` puts the effect entity from `MakeAbility` under the entity you pass. So a `SendDown` to the parent also delivers cancellation to running effects, with no code that searches the children (unverified).
- Separate cancellation reasons with subclasses of `cancel_reason`. Write which reason stops the effect in `CanCancel`.
- Prevent double activation with `ActiveEffects.Length = 0` in `CanUse`. However, when the effect component is swapped as in section 2, `ActiveEffects` was observed to stay 0 after `Use` (partially verified, v44.00). Check that the count goes up before relying on it; if it does not, keep a "running" flag in the tracking component. To reapply, send cancellation first, then activation.

```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

activate_heal_event := class(scene_event):
    Instigator:player

cancel_heal_event := class(scene_event):
    Reason:cancel_reason

player_cancel := class(cancel_reason){}

heal_context := class(ability_context){}

# Attached to the effect prefab's entity. Holds only what the effect does and how it ends
heal_effect_component := class<final_super>(ability_effect_component):
    @editable
    Interval:float = 1.0
    @editable
    Amount:float = 1.0
    @editable
    Lifetime:float = 5.0

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        player_cancel[Reason]

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := cancel_heal_event[SceneEvent], Cancel[Event.Reason]):
            return false
        (super:)OnReceive(SceneEvent)

    OnSimulate<override>()<suspends>:void =
        race:
            Sleep(Lifetime)
            loop:
                Sleep(Interval)
                HealTargets()
        EndUse(false)

    HealTargets():void =
        if (ValidContext := Context?):
            for (Target : ValidContext.Targets, Component : Target.GetComponents(), Character := fort_character[Component]):
                Character.Heal(Amount)

heal_ability := class(ability(heal_context, ability_effect)):
    EffectPrefab:concrete_subtype(ability_effect)

    CanUse<override>(Parent:entity, InContext:heal_context)<decides><reads>:void =
        ActiveEffects.Length = 0

    MakeContext<override>()<transacts>:heal_context = heal_context{}
    MakeAbility<override>()<transacts>:ability_effect = EffectPrefab{}

# Attached to a child of the character entity. Activates on the signal and removes finished effects
ability_tracker_component := class<final_super>(component):
    HealAbility:heal_ability

    OnSimulate<override>()<suspends>:void =
        loop:
            EffectEntity := HealAbility.EndUseEvent.Await()
            EffectEntity.RemoveFromParent()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := activate_heal_event[SceneEvent]):
            Activate(Event.Instigator)
            return true
        (super:)OnReceive(SceneEvent)

    Activate(Instigator:player):void =
        if (CharacterEntity := Instigator.GetFortCharacter[].GetEntity[]):
            NewContext := heal_context:
                Instigator := option{Instigator}
                Targets := array{CharacterEntity}
            HealAbility.Use(CharacterEntity, NewContext)
```
(type-checked, v44.00)

The sender gets the character entity and calls `SendDown(activate_heal_event{Instigator := Player})` / `SendDown(cancel_heal_event{Reason := player_cancel{}})`. To make `heal_effect_component` run on the effect entity you need section 2. The sample does not include creating `ability_tracker_component` with its `HealAbility` (a `heal_ability` given an `EffectPrefab`) and attaching it to the character.

### 2. If your effect component does not run, remove the default one
- `ability_effect` already has a default `ability_effect_component`. `AddComponents` with your own without removing it does not attach it, and `OnBeginUse` is not called (partially verified, v44.00).
- After calling `RemoveFromEntity()` on the default `AbilityComponent` and then `AddComponents` with your own, `Use` called `OnBeginUse`, and `Cancel[...]` called `CanCancel` then `OnEndUse` (verified, v44.00).
- Even after the swap, the field `AbilityComponent` still points to the removed default component. Get your own with `GetComponent[your_type]` (partially verified, v44.00).
- Swapping when the effect is a prefab passed as `concrete_subtype(ability_effect)` is unverified.

### 3. Built-in status effects (ice, ...) (unverified, as of a 2026-08 post)
- The condition for the effect to apply appears to be "being a child of the target entity". One possible use is to attach it as a child only while inside an area.
- Setting the duration (`StatusEffectDuration`) to 0 is reported to make it permanent. The digest only says "minimum 0" and gives no meaning. Prepare a way to stop it before using it.
- For putting a template ability (`template_ability`) on an item, see section 11 of [04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md).

## Anti-patterns
- Calling `Use` without waiting for `EndUseEvent`, leaving finished effect entities behind.
- Attaching a zero-duration effect without deciding how to remove it.

## Related
- [04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [SceneEventRouting](SceneEventRouting.md)
