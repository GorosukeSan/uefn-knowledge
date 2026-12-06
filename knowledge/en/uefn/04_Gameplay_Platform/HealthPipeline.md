# Health pipeline (health_component, damage_event, modifiers)

> Summary: Read this for giving your own entities health with `/UnrealEngine.com/HealthPipeline`, sending damage and healing, inserting reductions or multipliers, and catching death. In v44.00 `@experimental` was removed (it can be published) and pools can now only be set in code. It also covers the differences for the player's character entity and for wildlife.
> Applies to: UEFN v44.00 | Confidence: Mainly the v44.00 digest declarations and release notes. Items confirmed in a live session on v43.00 carry that version

## Problem / Background
- The health mechanism is a Scene Graph component plus events. `health_component` holds a list of pools (`health_pool_entry`) and processes `damage_event` / `healing_event` received as scene_events.
- In v44.00 `@experimental` was removed from the whole HealthPipeline (`health_component`, `damage_event`, `healing_event`, `fort_health` / `fort_shield` / `fort_overshield`, etc.) (digest declaration). The v44.00 release notes say it is a regular feature and the island can be published. A real publish validation is Unverified.
- **In v44.00 pools can no longer be set in the Details panel or in an archetype.** `health_component.HealthPools` (an `@editable` var) was removed, and pools are set in code with `GetHealthPools` / `GetHealthPool` / `AddHealthPool` / `RemoveHealthPool`. **Pool values saved on placed entities are discarded** (v44.00 release notes).
- Judging whether damage took effect by the return value of `SendUp` (consumed) is wrong for players and wildlife.
- The player's character entity also has a `health_component`. However, right after joining, damage_event may not take effect.

## Solution

### 1. Give your own entity health
- Attach a `health_component` to the entity and add pools with `AddHealthPool` (added at the end, applied in order). Tell pools apart by tag (a subclass of `health_pool_tag`). Remove with `RemoveHealthPool(Pool)` (`health_pool_entry` is `<unique>`, so pass the instance you added).
- For the health of an entity placed in the level too, add it from code, such as in the component's `OnBeginSimulation`, rather than entering it in Details. Pools entered in Details up to v43.12 disappear in v44.00, so recreate them.
- With this it can receive damage_event / healing_event (Partially verified (v43.00)).

The caller (a component's `OnBeginSimulation`) calls `MakeTarget` and uses the returned `health_component` (type-checked, v44.00).

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

target_hp_tag := class(health_pool_tag){}

MakeTarget(Parent:entity):health_component =
    Target := entity{}
    Health := health_component{Entity := Target}
    Target.AddComponents(array{Health})
    Parent.AddEntities(array{Target})
    Health.AddHealthPool(health_pool_entry{Tag := target_hp_tag{}, CurrentValue := 100.0, MaxValue := 100.0})
    Health

target_spawner_component<public> := class<final_super>(component):

    var TargetHealth : ?health_component = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        NewHealth := MakeTarget(Entity)
        set TargetHealth = option{NewHealth}
```
- To pick a pool, use `GetHealthPool[target_hp_tag]` (`<decides>`) rather than `GetHealthPools()[0]` (section 7c of [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)).

### 2. Damage and healing: create a scene_event and SendUp it
- The sender creates the event and delivers it with `SendUp` on the target entity. The first `health_component` it meets processes it, and the result goes into the event's `Result`.
- On your own entity `SendUp` returns true (consumed) and the pool decreases (Partially verified (v43.00)). Healing has the same shape with `healing_event`.

The caller receives the result and uses it for display or logging (type-checked, v44.00).

```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/HealthPipeline }

DealDamage(Target:entity, Amount:float):?health_adjustment_result =
    Event := damage_event:
        Context := health_adjustment_context{}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result

damage_example_component<public> := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        MaybeResult := DealDamage(Entity, 10.0)
        if (Result := MaybeResult?):
            Print("Damage applied: {Result.Results.Length} entries")
        else:
            Print("No result")
```
- Pass who dealt the damage with `health_adjustment_context{Instigator := option{AttackerEntity}}` (`Instigator` is `?entity`). The involved entities are `Participants:[]entity` (renamed from `Contributors` up to v43.12; v44.00 digest).

### 3. Reductions and multipliers: insert a modifier with AddModifier
- Subclass `health_adjustment_modifier` and override `Evaluate`. Insert it with `health_component.DamageModifiers.AddModifier(Modifier)`, and remove it with the returned `cancelable`.
- `AddModifier` takes one argument and **appends to the end of the stack** (evaluated in the order added). In v43.00, `AddModifier(Modifier, Position)` let you specify the position, and "x0.5 (position 1)" → "-5 (position 2)" turned 40 damage into 15 (Partially verified (v43.00)). In v44.00 the order is the order added. Evaluation in added order is based on the digest description and Unverified in a live session.
- `health_adjustment_result.Results` that arrives in `OnDamaged` is the value after modifiers are applied.

Keep the `cancelable` you inserted and remove it when the effect ends (type-checked, v44.00).

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

scale_modifier := class(health_adjustment_modifier):
    Scale:float = 0.5
    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        health_adjustment_entry{HealthDelta := InValue.HealthDelta * Scale, Categories := InValue.Categories}

guard_component<public> := class<final_super>(component):

    var GuardHandle : ?cancelable = false

    # When the effect starts
    StartGuard():void =
        if (Health := Entity.GetComponent[health_component]):
            set GuardHandle = option{Health.DamageModifiers.AddModifier(scale_modifier{Scale := 0.5})}

    # When the effect ends
    EndGuard():void =
        if (Guard := GuardHandle?):
            Guard.Cancel()
        set GuardHandle = false
```
- There are three layers of modifiers: the event's `Modifiers`, the pool's `DamageModifiers`, and the component's `DamageModifiers`. Within a layer the modifiers are chained in order, each layer's output is turned into a single multiplier (output ÷ input), and the three layers' multipliers are multiplied together. If any layer is 0 the entry is invalidated, and if negative the direction is reversed (v44.00 digest description). Only the component layer was confirmed in a live session.
- The part that does not fit in a pool is divided back by the multiplier and moves to the next pool, where the layer multiplier is applied again. What remains after passing through all pools is `Result.Excess`.
- `health_adjustment_modifier` can receive the `Context` / `Target` / `Pool` being evaluated in `PreEvaluate` / `PostEvaluate` (`<protected>` vars).

### 4. Death and Excess
- When a pool runs out, `IsAlive[]` fails and `OnDied` arrives. The part that does not fit in the pool goes into `Result.Excess` (500 damage gave 1 Excess entry. Partially verified (v43.00)).
- `OnDied` is a `listenable(tuple())`, so the handler takes `(:tuple()):void`.

Keep the `cancelable` of the subscription and cancel it at the end (type-checked, v44.00).

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

death_watch_component<public> := class<final_super>(component):

    var DiedSubscription : ?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Health := Entity.GetComponent[health_component]):
            set DiedSubscription = option{Health.OnDied.Subscribe(OnTargetDied)}

    OnEndSimulation<override>():void =
        if (Subscription := DiedSubscription?):
            Subscription.Cancel()
        (super:)OnEndSimulation()

    OnTargetDied(:tuple()):void =
        Print("Broken")
```

### 5. The player's character entity
- The entity from `fort_character.GetEntity[]` has a `health_component` (Partially verified (v43.00)). There are three pools, and the order of `GetHealthPools()` is overshield → shield → health.
  - `fort_overshield` 0/0, `fort_shield` 0/100, `fort_health` 100/100. The values matched `fort_character.GetHealth()` / `GetShield()`.
  - Get them with tags from `/Fortnite.com/FortHealthPipeline`, such as `GetHealthPool[fort_health_tag]`. The first is the overshield, not the shield, so do not index.
- When you `SendUp` a damage_event to a player, **consumed is always false** (even when it takes effect).
  - Health decreased after more than ten seconds from joining, and after resuming by resending (v43.00).
  - When sent about 6 seconds after start it did not decrease (v43.00). `fort_character.Damage` also has no effect right after joining, so it looks like spawn protection. Whether the cause is spawn protection is Unverified.
  - Judge whether it took effect by the before/after difference of `GetHealth()`. For logic that hits right after start, send it after landing and a few seconds of waiting.
- Whether rewriting a pool value is reflected in the HUD, and whether you can add your own pool to a player, is Unverified (as of v43.00; also Unverified in v44.00).
- Known limitations (v44.00 release notes): Fortnite health (`fort_health` etc.) does not work on entities other than NPC templates. Some weapons do not damage entities. Damage over time (DoT) hits only once, when it is applied.

### 6. Wildlife
- Wildlife (subclasses of `wildlife_template`) has one health pool in `HealthComponent` ([WildlifeEntities](WildlifeEntities.md)).
- When a damage_event was sent with `SendDown`, there were times when health decreased though consumed was false, and times when it did not decrease though consumed was true. Do not rely on consumed. Judge by the before/after difference of the pool's `CurrentValue`.
- Known limitations (v44.00 release notes): `AddHealthPool` / `RemoveHealthPool` do not work on wildlife, and shields do not absorb damage. For wildlife, only read the pool values.

### 7. Publishing
- Since `@experimental` was removed in v44.00 (digest declaration), there is no longer a reason that blocks publishing (the v44.00 release notes also say it can be published). A real publish validation is Unverified.
- If in v43.x you built a substitute of "holding health as your own values on islands you publish", in v44.00 you can move to HealthPipeline. Keep the substitute only where you hit the known limitations above (wildlife, DoT, some weapons).

## Anti-patterns
- Judging that damage took effect from the return value of `SendUp` (consumed) (always false for players, unstable for wildlife).
- Getting a player's pool with `GetHealthPools()[0]` (the first is the overshield).
- Sending damage to a player right after joining or before landing and deciding it is a bug when it does not take effect.
- Leaving a modifier inserted forever (call `cancelable.Cancel()` when the effect ends).
- Setting pools of placed entities in Details (cannot be set in v44.00, and saved values are discarded).

## Related
- [WildlifeEntities](WildlifeEntities.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
