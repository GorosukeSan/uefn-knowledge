# health_component

> Summary: Gives a Scene Graph entity health. Attach it to breakable objects and enemies you build yourself.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
It handles health, layers such as shields, and multipliers for armor or weak points together. If you only want to change a player's health, `Damage` and `Heal` on [fort_character](../../Fortnite/fort_character/README.md) are easier.

## How to use it
Each bar of health is called a pool. A new component has none, so start by adding one with `AddHealthPool`. This crystal breaks after four interactions.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

crystal_health_tag<public> := class(health_pool_tag){}

# A crystal with 100 health. Each interaction takes 30
crystal_component<public> := class<final_super>(component):
    @editable
    MaxHealth:float = 100.0

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Health := Entity.GetComponent[health_component]
            Interactable := Entity.GetComponent[interactable_component]
        then:
            # Do not add it twice when the entity re-enters the scene
            if (not Health.GetHealthPool[crystal_health_tag]):
                Health.AddHealthPool(health_pool_entry{Tag := crystal_health_tag{}, CurrentValue := MaxHealth, MaxValue := MaxHealth})
            set Subscriptions = array:
                Health.OnDamaged.Subscribe(OnDamaged)
                Health.OnDied.Subscribe(OnDied)
                Interactable.SucceededEvent.Subscribe(OnHit)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnHit(Agent:agent):void =
        Damage := damage_event:
            Context := health_adjustment_context{Instigator := option{Agent}}
            Entries := array{health_adjustment_entry{HealthDelta := 30.0}}
        Entity.SendUp(Damage)

    OnDamaged(Result:health_adjustment_result):void =
        if (Pool := Entity.GetComponent[health_component].GetHealthPool[crystal_health_tag]):
            Print("Health left: {Pool.CurrentValue}")

    OnDied():void =
        Entity.RemoveFromParent()
```

Put four components on the crystal's entity: a mesh, `health_component`, [basic_interactable_component](../../Verse/basic_interactable_component/README.md) and this one.

There is no function that deals damage. Create a [damage_event](../damage_event/README.md) and send it with `SendUp` on the target entity. To heal, send a [healing_event](../healing_event/README.md) the same way.

The entity does not disappear by itself at zero health. Write what follows in `OnDied`: removing it, giving a reward, and so on.

On v44.00 some weapons do not damage entities. If players should break it with a weapon, first check that the weapon you plan to use takes health away.

## Behavior and notes
### Several pools
Pools lose health in the order they were added. For a shield that goes first, add the shield and then the health. What the shield cannot absorb moves on to the next pool.

Adding the same pool twice gives two. A `CurrentValue` above `MaxValue` is not corrected either, so set the values properly before adding.

### Is it alive
`IsAlive[]` succeeds while at least one pool has something left. Before any pool is added it counts as not alive, so a check right at the start fails.

Even after reaching zero, healing makes it alive again. If a defeated object should stay down, remove the entity in `OnDied` or stop sending heals.

### How much took effect
Read `Event.Result` after sending, or the result passed to `OnDamaged`. Sending 100 to a target with 70 left removes 70, and the other 30 goes into `Excess`. When scoring by damage dealt, use the amount in the result, not the amount sent.

### Armor and multipliers
Modifiers can be placed on the event, the pool and the component, and all of them multiply. If any one is 0, no damage gets through. See [handling health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md) for how to write them.

### Versions
Added in v43.00, and usable in published islands since v44.00. As of v44.00 pools can no longer be set in the Details panel, so add them in code.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The default health component: processes damage and healing scene events
# against an ordered array of health pools.
# 
# ==============================================================================
# Scene Events
# 
# Senders BUILD the adjustment event themselves and deliver it with SendUp:
# 
# Event := damage_event:
# Context := health_adjustment_context{Instigator := option{Agent}}
# Entries := array{health_adjustment_entry{HealthDelta := 70.0}}
# Target.SendUp(Event)
# DealtResult := Event.Result
# 
# The event's Modifiers stack is supplied by the sender - gather modifiers
# from participants however your game sees fit before sending.
# 
# OnReceive consumes the first damage_event/healing_event that reaches this
# component: pools are adjusted, the event's Result is set, OnDamaged or
# OnHealed is signaled with that result, and OnDied is signaled when the
# adjustments took IsAlive from succeeding to failing.
# 
# ==============================================================================
# The Math - Layer-Factor Multiplication
# 
# Pools are processed in order; within each pool, entries are processed in
# order. Per (pool, entry), three modifier stack LAYERS are consulted:
# 
# 1. the event's stack     (Event.Modifiers, supplied by the sender)
# 2. the pool's stack      (Pool.DamageModifiers / Pool.HealingModifiers)
# 3. the component's stack (DamageModifiers / HealingModifiers)
# 
# Each layer independently evaluates the REAL entry with natural semantics -
# a stack's modifiers chain internally, and the whole stack's output folds
# to ONE factor:
# 
# Factor = Stack.Evaluate(Entry).HealthDelta / Entry.HealthDelta
# 
# The layer factors MULTIPLY: Multiplier = FEvent * FPool * FComponent. A
# factor of 1.0 is naturally inert; a 0 from ANY layer zeroes the multiplier
# and NULLIFIES the entry (a 0-delta result entry is recorded and nothing
# remains to continue on); a negative factor flips the direction.
# 
# ==============================================================================
# Application, Unwind, and Excess
# 
# Scaled = Remaining * Multiplier
# 
# The pool is first gated by its CanProcessAdjustment. The SIGN of Scaled
# then decides direction: in a damage_event a positive Scaled damages the
# pool toward 0 while a negative Scaled heals it toward MaxValue (a
# healing_event mirrors this). Scaled is negative when the entry's
# HealthDelta or the folded multiplier is negative - a negative HealthDelta
# entry is valid input and starts in the reversed direction. A pool with no
# capacity in that direction is skipped and the entry continues on
# unchanged.
# 
# What the pool absorbs is recorded as a result entry carrying the pool's
# Tag, the entry's Categories, and the direction actually applied
# (damage_tag or healing_tag). Overflow UNWINDS by dividing the multiplier
# back out - Remaining = (Scaled - Absorbed) / Multiplier - and continues to
# the next pool, where the layers are consulted again. Whatever survives
# every pool lands in Result.Excess at its unwound value.
# 
# A zero HealthDelta entry adjusts nothing but still records one 0.0 result
# entry on the pool it would land on (first with capacity in the event's
# direction, else the last eligible pool), with no Excess.
# 
# Example: a 70 damage entry against shields at 50 carrying a 2x pool trait,
# with a 3x record on the event: multiplier 2 * 3 = 6, so 420 to apply;
# shields absorb 50; the remaining 370 unwinds to ~61.7 and continues to
# the next pool at THAT pool's multipliers.
health_component<native><public> := class<final_super>(component):
    # The health pools, in adjustment-application order.
    GetHealthPools<public>()<reads>:[]health_pool_entry = external {}

    # The first pool whose identity Tag is an instance of PoolTag; fails
    #  when none match.
    GetHealthPool<public>(PoolTag:castable_subtype(health_pool_tag))<decides><reads>:health_pool_entry = external {}

    # Appends a pool (applied after the existing pools).
    AddHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}

    # Removes the given pool instance (health_pool_entry is unique).
    RemoveHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}

    # Component-layer damage modifier stack.
    var DamageModifiers<public>:health_adjustment_modifier_stack = external {}

    # Component-layer healing modifier stack.
    var HealingModifiers<public>:health_adjustment_modifier_stack = external {}

    # Signaled after a damage event is processed, with the result that was applied.
    OnDamaged<native><final><public>:listenable(health_adjustment_result) = external {}

    # Signaled after a healing event is processed, with the result that was applied.
    OnHealed<native><final><public>:listenable(health_adjustment_result) = external {}

    # Signaled when an adjustment takes IsAlive from succeeding to failing.
    OnDied<native><final><public>:listenable(tuple()) = external {}

    # Signals OnDamaged and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalDamaged<native><protected>(Result:health_adjustment_result)<transacts>:void

    # Signals OnHealed and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalHealed<native><protected>(Result:health_adjustment_result)<transacts>:void

    # Signals OnDied and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalDied<native><protected>()<transacts>:void

    # Succeeds while the component is alive; override to change the gate.
    IsAlive<public>()<decides><reads>:void = external {}

    # Adjustments arrive as scene events (senders build them and SendUp to
    #  the target). A processed event is consumed to stop it climbing past the
    #  first health component; unhandled events keep traversing.
    OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `DamageModifiers` | Multipliers applied to damage this component receives. |
| `HealingModifiers` | Multipliers applied to healing this component receives. |
| `OnDamaged` | Signaled with the result after damage is processed. |
| `OnHealed` | Signaled with the result after healing is processed. |
| `OnDied` | Signaled when no pool has anything left. |

## Functions
| Function | Description |
| --- | --- |
| `GetHealthPools` | Returns all pools in the order they lose health. |
| `GetHealthPool` | Returns the first pool with the given tag. Fails if there is none. |
| `AddHealthPool` | Adds a pool at the end. |
| `RemoveHealthPool` | Removes the given pool. Does nothing if it was never added. |
| `SignalDamaged` | Signals `OnDamaged` from a subclass. Health does not change. |
| `SignalHealed` | Signals `OnHealed` from a subclass. Health does not change. |
| `SignalDied` | Signals `OnDied` from a subclass, once per call. Health does not change. |
| `IsAlive` | Succeeds while at least one pool has something left. |
| `OnReceive` | Called by the engine when a damage or healing event arrives. |

## Related
- [damage_event](../damage_event/README.md)
- [health_pool_entry](../health_pool_entry/README.md)
- [Handling health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
