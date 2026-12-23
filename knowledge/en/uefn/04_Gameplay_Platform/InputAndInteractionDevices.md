# Input and interaction devices and components

> Summary: How to receive key input (Input Trigger Device / InputMapping), range checks for interaction targets, wiring reactions from an interaction, and an abstraction that lets you pick device events in the editor. The mismatch between the "E key" guide icon and the key that actually works, and the direction of Move values, are also here.
> Applies to: UEFN v43.00 | Confidence: Partially verified (items seen from v43.10 on carry their version; each section carries its own marker)

## Problem / Background
- As of v43.00, neither the `interactable_component` base nor standard devices have "entered the range" or "prompt shown" events. `basic_interactable_component` requires that the target be looked at. You cannot attach two interaction components to the same entity.
- An input action arrives only while an InputMapping containing it is active. The ActionWidget icon also appears only while the Mapping is active.
- Removing a shared Mapping stops other features' input.

## Solution

### 1. Use an Input Trigger Device for key input limited to a section
- Example: Creative Input Action = Custom (Interact), Require Registered, Show On HUD = false. Register the target at the start of the section and receive with `PressedEvent`.
- With Consume Input = true, that key does not reach anything else during the section. Check that the section does not overlap with other features using the same key.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Accept a key only from players inside the section
section_input_device := class(creative_device):
    @editable
    EnterTrigger:trigger_device = trigger_device{}

    @editable
    ExitTrigger:trigger_device = trigger_device{}

    # An input trigger with Require Registered on
    @editable
    Input:input_trigger_device = input_trigger_device{}

    OnBegin<override>()<suspends>:void =
        EnterSubscription := EnterTrigger.TriggeredEvent.Subscribe(OnEnter)
        ExitSubscription := ExitTrigger.TriggeredEvent.Subscribe(OnExit)
        KeySubscription := Input.PressedEvent.Subscribe(OnKeyPressed)
        defer:
            EnterSubscription.Cancel()
            ExitSubscription.Cancel()
            KeySubscription.Cancel()
        Sleep(Inf)

    OnEnter(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Input.Register(Agent)

    OnExit(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Input.Unregister(Agent)

    OnKeyPressed(Agent:agent):void =
        Print("key pressed inside the section")
```

Section 1 as a single device. It calls `Register` when a player enters and `Unregister` when they leave. A player eliminated inside who respawns elsewhere never crosses the exit trigger and stays registered, so call `Unregister` on respawn too. Settings such as `Consume Input` are chosen on the input trigger.

### 2. Verse InputMapping: "the feature that added it removes it", and never remove a shared Mapping
- Use `AddInputMapping` on `GetPlayerInput[Player]` and receive the events of `GetInputEvents(Action)`. For one handling per press use `BeginDetectEvent` (`TriggerActivationEvent` can also arrive on release → section 2 of [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)).
- A feature-specific Mapping gets `RemoveInputMapping` when that feature ends. Do not remove Mappings that other features such as weapons and movement also use.
- If several features use the same Mapping, count usage per player and remove it only when it reaches 0.
- Separate receiving input from handling it: send the press as a global event and let other features receive it.
- For the menu Mapping (`MenuNavigationMapping`), the default is reference counting that removes it when no screen uses it any more (sections 1 and 5 of [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)). Leaving it attached keeps stealing Esc, E and so on as UI operations (Partially verified).
- Disputed: as a countermeasure to the suspicion that the menu cannot be pressed for mid-game joiners (a design that attaches only on 0 → 1, so once an attach is missed it never attaches again), there is an example that only Adds and does not use `RemoveInputMapping` (v43.12). It has not been confirmed in a live session, and it conflicts with another record that the Esc menu stopped appearing in the never-remove version, so it is not the default. Cover missed attaches by reattaching on a trigger such as character spawn (section 5 of [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)).

### 3. Build "being near" for interaction with a range volume
- Place a range volume about the outline of the target plus 3 m left/right and 1 m up/down, and while a player is inside, grant a state ID (for example, key lockout for other features) ([PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)).
- Substitute an input trigger, not `basic_interactable_component`, for "can be pressed from anywhere within the range".

### 4. Reactions from an interaction go to descendants with SendDown
- Attach a switch component to the same entity as `basic_interactable_component`, toggle it on `SucceededEvent`, and SendDown `switch_changed_event{On}`. Reaction sides such as lights, enabling and animations connect just by being attached to child entities (the switch holds no references).
- A purchase-locked interaction: subclass `interactable_component`, run `BuyOffer` for non-purchasers and a descendant action component for purchasers. Override `InteractMessage` to switch the prompt text by purchase state ([EntitlementsAndOffers](EntitlementsAndOffers.md)).

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

switch_changed_event := class(scene_event):
    On:logic

# Toggle on each interaction and tell the descendants
interact_switch_component<public> := class<final_super>(component):
    var On:logic = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[basic_interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        (super:)OnEndSimulation()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSucceeded(Agent:agent):void =
        if (On?):
            set On = false
        else:
            set On = true
        Entity.SendDown(switch_changed_event{On := On})

# Reaction side on a child entity. Turns a light on and off
switch_light_component<public> := class<final_super>(component):
    # Match the switch's initial value (off)
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[light_component]):
            Light.Disable()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Changed := switch_changed_event[SceneEvent]
            Light := Entity.GetComponent[light_component]
        then:
            if (Changed.On?):
                Light.Enable()
            else:
                Light.Disable()
        false
```

The switch only receives `SucceededEvent` and calls `SendDown`. To make something react, put the receiving component and a light on a child entity. The subscription is cancelled when the component ends.

### 5. Make device events selectable in `@editable`
- Define `ActivatedEvent()<suspends>:?agent` on `device_event_base := class<abstract>` and implement "entered the volume", "left the volume" and "trigger fired" in subclasses. Writing `@editable Trigger:device_event_base = volume_enter_event{}` lets you pick in the editor which event of which device fires it.

### 6. Result judgement in device UI and mini-challenges
- `skilled_interaction_device` waits for the Perfect / Good, Bad / Failed / Canceled events with a race and adopts only those whose Instigator is the player. Always stop movement devices and sound effects with `defer`.
- Judge the choice of `popup_dialog_device.RespondingButtonEvent` by the index of `(agent, index)`. When switching a `tracker_device`, `Sleep(0.0)` after `Remove` and then `Assign` (prevents duplicate display).

### 7. Print to check the direction of Move (2-axis) values (Partially verified (v43.10))
- For an input_action Move, forward was Forward component = +1 and **right was Left component = +1** (opposite to the name). To match the screen's left and right, flip the sign of Left.
- Move / Jump / Crouch events arrive even during stasis. They do not arrive while a UI that takes input is shown (section 5 of [TeleportAndStasis](TeleportAndStasis.md)).

### 8. The standard interaction display (the mobile interact button) appears only while an interactable is being looked at
Partially verified (design check). The reach distance has not been measured, so it is Unverified.
- A custom input of "start with E anywhere inside the volume, whichever way you face" could not start on phones, because the touch interact button appears only "while looking at something interactable". To show the standard display, create at runtime an invisible box (a cube mesh) derived from `basic_interactable_component` and narrow who sees it with `SetPresentableToPlayers` (it does not work on entities placed in the level).
- If the box is large the camera ends up inside it and the display does not appear, so stack boxes each slightly bigger (give it a layer count and step).
- The approach was later changed and removed (phones now start with a round join button + a key for the area). Whether to use the standard display is a question of reach distance, which is not in public material, so measure it in a live session if needed.

### 9. There are two ways of receiving the "E key", and the guide icon and the key that actually works differ (Partially verified (cross-checking code and device settings))
- The ActionWidget icon is `IA_Interact`, but the input trigger device's "Creative Input Custom 6 (Interact)" is a different action, and with the user's key settings it can differ from the standard key (the device description also notes this). The input trigger's "standard action" choices are only fire, aim, crouch, sprint and jump; there is no interact.
- The inputs in Verse's `(/Fortnite.com/Input:)Character` are Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Move (v43.x digest; `@experimental` was removed from Interact, InteractMapping and Move). Replacing Custom 6 with a subscription to `Character.Interact` matches the guide icon.
- However, the Enhanced Input version cannot "consume input", so using the held item and aiming also fire at the same time. Do not replace places that need consumption (like Custom 1 and 2).
- When the input that opens something depends on an input list that MCP cannot rewrite (`IA_Reload` etc.), swap that input from Verse to another action (such as right-click `IA_WeaponSecondary`) and align the guide icon to the same action. Where right-click conflicts with other features, add a condition not to open.

## Anti-patterns
- Removing a shared Mapping when a feature ends.
- Trying to show an icon by overwriting the ActionWidget's `InputActions` / `DesignTimeKey` (causes a validation error; [SessionValidationErrors](SessionValidationErrors.md)).

## Changes in v43
- Unverified (may have changed since v43): `OnStarted` of `basic_interactable` is now called at the "start" of a long press. If you used `StartedEvent` / `OnStarted` for completion handling (purchase, toggle), move it to `SucceededEvent`. Cooldown handling was also fixed, so check it if you added a workaround.
- v44.00 fixed three `interactable_component` / `basic_interactable_component` bugs (official release notes; not observed in a live session): usable from farther than the prompt distance, never re-enabled if disabled before game start, and not responding when added at runtime to an entity that already had a mesh. If it does not respond on a version before v44.00, suspect these three first.

## Related
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [TeleportAndStasis](TeleportAndStasis.md)
