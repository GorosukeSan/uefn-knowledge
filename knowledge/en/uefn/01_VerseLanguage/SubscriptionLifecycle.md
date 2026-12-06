# Managing the cancelable from Subscribe (preventing double subscriptions)

> Summary: If you discard the `cancelable` returned by `listenable.Subscribe`, the subscription is never released and the handler fires two or three times across rounds. Enforce "every subscription registers its cancellation" with a type (an interface) or a `cancelable_set`.
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- `Subscribe` returns a `cancelable`. If you discard it, the subscription can outlive the component's simulation, and `OnRoundStarted` or area-entry events were called in duplicate every time a round restarted (the same bug recurred in several files).
- If round-scoped state is kept, it survives even when the device is reset at the round switch (for example, it stays `InProgress` and never plays).
- A `Subscribe` callback cannot receive extra arguments, so you cannot tell which device it came from.

## Solution
### 1. Hold the cancelables together and cancel them all at the end
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }

# Bundles several cancelables into one
cancelable_set<public> := class(cancelable):
    Cancelables<public>:[]cancelable
    Cancel<override>()<transacts>:void =
        for (Item : Cancelables):
            Item.Cancel()

# Cancels it if there is one
(Subscription:?cancelable).CancelIfSet<public>()<transacts>:void =
    if (Active := Subscription?):
        Active.Cancel()

player_watch_component<public> := class<final_super>(component):
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # Subscribe (a call with side effects) outside a failure context, then put the result into option{}
            AllSubscriptions := cancelable_set{Cancelables := array{
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded),
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}}
            set Subscription = option{AllSubscriptions}

    OnEndSimulation<override>():void =
        Subscription.CancelIfSet()
        set Subscription = false
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void = Print("Joined")
    OnPlayerRemoved(Player:player):void = Print("Left")
```
(type-checked, v44.00)

### 2. Make "subscribed but forgot to register the cancel" impossible to write
- Provide a `cancelable_owner` interface (`AddCancelables` / `ClearCancelables`) and call `ClearCancelables` at round end and in `OnEndSimulation`.
- Limit subscriptions to round management to a combined interface such as `round_subscriber := interface(round_listener, cancelable_owner)` and a dedicated function such as `Entity.BindRound(Self)`. Forbid direct Subscribe by convention.
- Caution: if you put the subscription of a component that is enabled externally before the round starts into the "round cancelable", it is removed by the bulk cancel of the round cancelable at round start. Separate cancelables by lifetime.

### 3. Reset round-scoped state at both round start and round end
Send an end notification and forget the state at the end, and forget it again at the start (doing only one misses cases).

### 4. A wrapper that passes extra data to the callback
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

# Passes extra data (here, the button's index) along with the Subscribe callback
subscription_wrapper<public>(t:type) := class:
    ExtraData<public>:t
    OutputFunc<public>:tuple(agent, t) -> void
    InputFunc<public>(Agent:agent):void = OutputFunc(Agent, ExtraData)

button_panel_device<public> := class(creative_device):
    @editable
    Buttons<public>:[]button_device = array{}

    var Subscriptions<private>:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # for is an expression that returns an array, so the cancelables can be taken as an array directly
        set Subscriptions = for (Index -> Button : Buttons):
            Button.InteractedWithEvent.Subscribe(
                subscription_wrapper(int){ExtraData := Index, OutputFunc := OnButtonPressed}.InputFunc)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Receives which button it came from as Index
    OnButtonPressed(Agent:agent, Index:int):void =
        Print("Button {Index} was pressed")
```
(type-checked, v44.00)
Required when one handler receives events from several devices of the same kind (there is a case where, without it, the source could not be told apart). The wrapper class is needed because nested functions (closures) and lambdas cannot be used in UEFN as of v43.00 (official docs).

### 5. Additions from the official docs and the digest
- Subscribe and Cancel take part in transactions. A Subscribe done inside a failure context that fails is undone, and a Cancel is also rolled back so the subscription remains (official docs). In the v43 digest both `subscribable.Subscribe` and `cancelable.Cancel` are `<transacts>`, and device listenables and your own `event` (v43 onward) implement the same `subscribable`, so this applies to all of them by type (stated in the digest). Not verified at runtime. Do the Subscribe and store the cancelable outside a failure context.
- From v43 you can also Subscribe to your own `event(t)`, and the return value is the same `cancelable`. At runtime the callback is called, and not called after `Cancel()` (Verified, v43.00). Management such as the `cancelable_set` in 1 works unchanged (-> [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)). Up to v42 only listenables such as devices could be subscribed to.
- Standard APIs also unify "register -> unregister" by returning a `cancelable` (`modifier_stack.AddModifier` and others). If your own registration APIs also return a `cancelable`, the same management works.

### 6. Notifying everyone on every leave/join notice grows with the square of the player count (Unverified: an estimate from reading the code; real load not measured)
- If processing that "sends a stop to everyone before deciding whether to let it through" is called on every leave notice, then when 20 players leave at once the same device is hit about 230 times in one frame (20 + 20 + 190). Merge the notification entry into one call.
- A design that sends `SendDown` to the whole scene every second and calls `OnReceive` on every component is also unnecessary when only a few kinds of component receive it. Limit the receivers and make them direct listeners.

### 7. Discard session-lifetime stores on every rebuild (Unverified)
- If a session-lifetime store or module variable keeps holding components or widgets, then when the simulation is rebuilt by a push or a round restart, it uses a reference that is gone and causes a NULL-reference error. Discard it on rebuild with a small shared helper, or re-fetch components of other entities every round.
- A fix that discards everything at once can have side effects. If the bulk discard is called right after registering, it also removes your own subscription. The way to remove old references is "at the end of your own simulation remove only your own registrations, and the new one overwrites at its start".

## Anti-patterns
- Discarding the return value of `Device.SomeEvent.Subscribe(Handler)`.
- Leaving per-player subscriptions in place without storing them in a map (hold them as `[agent]cancelable` and Cancel on leave).

## Related
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ConcurrencyRules](ConcurrencyRules.md)
