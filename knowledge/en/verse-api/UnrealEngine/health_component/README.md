# health_component

> Summary: The default health component: processes damage and healing scene events against an ordered array of health pools.  ============================================================================== Scene Events  Senders BUILD the adjustment event themselves and deliver it with SendUp:  Event := damage_event: Context := health_adjustment_context{Instigator := option{Agent}} Entries := array{health_adjustment_entry{HealthDelta := 70.0}} Target.SendUp(Event) DealtResult := Event.Result  The event's Modifiers stack is supplied by the sender - gather modifiers from participants however your game sees fit before sending.  OnReceive consumes the first damage_event/healing_event that reaches this component: pools are adjusted, the event's Result is set, OnDamaged or OnHealed is signaled with that result, and OnDied is signaled when the adjustments took IsAlive from succeeding to failing.  ============================================================================== The Math - Layer-Factor Multiplication  Pools are processed in order; within each pool, entries are processed in order. Per (pool, entry), three modifier stack LAYERS are consulted:  1. the event's stack     (Event.Modifiers, supplied by the sender) 2. the pool's stack      (Pool.DamageModifiers / Pool.HealingModifiers) 3. the component's stack (DamageModifiers / HealingModifiers)  Each layer independently evaluates the REAL entry with natural semantics - a stack's modifiers chain internally, and the whole stack's output folds to ONE factor:  Factor = Stack.Evaluate(Entry).HealthDelta / Entry.HealthDelta  The layer factors MULTIPLY: Multiplier = FEvent * FPool * FComponent. A factor of 1.0 is naturally inert; a 0 from ANY layer zeroes the multiplier and NULLIFIES the entry (a 0-delta result entry is recorded and nothing remains to continue on); a negative factor flips the direction.  ============================================================================== Application, Unwind, and Excess  Scaled = Remaining * Multiplier  The pool is first gated by its CanProcessAdjustment. The SIGN of Scaled then decides direction: in a damage_event a positive Scaled damages the pool toward 0 while a negative Scaled heals it toward MaxValue (a healing_event mirrors this). Scaled is negative when the entry's HealthDelta or the folded multiplier is negative - a negative HealthDelta entry is valid input and starts in the reversed direction. A pool with no capacity in that direction is skipped and the entry continues on unchanged.  What the pool absorbs is recorded as a result entry carrying the pool's Tag, the entry's Categories, and the direction actually applied (damage_tag or healing_tag). Overflow UNWINDS by dividing the multiplier back out - Remaining = (Scaled - Absorbed) / Multiplier - and continues to the next pool, where the layers are consulted again. Whatever survives every pool lands in Result.Excess at its unwound value.  A zero HealthDelta entry adjusts nothing but still records one 0.0 result entry on the pool it would land on (first with capacity in the event's direction, else the last eligible pool), with no Excess.  Example: a 70 damage entry against shields at 50 carrying a 2x pool trait, with a 3x record on the event: multiplier 2 * 3 = 6, so 420 to apply; shields absorb 50; the remaining 370 unwinds to ~61.7 and continues to the next pool at THAT pool's multipliers.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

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

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DamageModifiers` | `var DamageModifiers<public>:health_adjustment_modifier_stack = external {}` | Component-layer damage modifier stack. |
| `HealingModifiers` | `var HealingModifiers<public>:health_adjustment_modifier_stack = external {}` | Component-layer healing modifier stack. |
| `OnDamaged` | `OnDamaged<native><final><public>:listenable(health_adjustment_result) = external {}` | Signaled after a damage event is processed, with the result that was applied. |
| `OnHealed` | `OnHealed<native><final><public>:listenable(health_adjustment_result) = external {}` | Signaled after a healing event is processed, with the result that was applied. |
| `OnDied` | `OnDied<native><final><public>:listenable(tuple()) = external {}` | Signaled when an adjustment takes IsAlive from succeeding to failing. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetHealthPools](GetHealthPools.md) | The health pools, in adjustment-application order. |
| [GetHealthPool](GetHealthPool.md) | The first pool whose identity Tag is an instance of PoolTag; fails when none match. |
| [AddHealthPool](AddHealthPool.md) | Appends a pool (applied after the existing pools). |
| [RemoveHealthPool](RemoveHealthPool.md) | Removes the given pool instance (health_pool_entry is unique). |
| [SignalDamaged](SignalDamaged.md) | Signals OnDamaged and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback. |
| [SignalHealed](SignalHealed.md) | Signals OnHealed and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback. |
| [SignalDied](SignalDied.md) | Signals OnDied and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback. |
| [IsAlive](IsAlive.md) | Succeeds while the component is alive; override to change the gate. |
| [OnReceive](OnReceive.md) | Adjustments arrive as scene events (senders build them and SendUp to the target). A processed event is consumed to stop |

## Notes
- Experimental (`@experimental`) feature.
