# UI and input for touch devices

> Summary: Design for when key-based UI breaks, cannot be pressed or cannot be started on mobile (touch). Covers detecting touch (`PreferredInputMethod` and `AvailableInputDevices`), delivering a touch-button press to Verse, how to word guidance text, the relationship with the standard interact prompt, and the two routes for receiving the "E key".
> Applies to: UEFN v44.00 | Confidence: a combination of Official docs (digest declarations) and Partially verified. One Unverified point (whether `Touch` is true on a touch-capable Switch). Each item is marked

## Problem / Background
- Fortnite's mobile controls have no permanent interact button. ActionWidget (the key icon) does not appear on touch devices ([ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)).
- The standard touch UI (the interact button) appears only "while looking at something interactable".

## Solution

### 1. Choose how to detect touch by "what you want to know" (digest declarations)
- The sources had two views, "use `PreferredInputMethod`" and "use `AvailableInputDevices.Touch`", but they do not actually contradict each other as facts; they answer different questions. The digest (v44.00) description: `PreferredInputMethod` is "the currently preferred input method, updated when you switch among keyboard/mouse, gamepad and touch". `available_input_devices` is "updated at runtime as devices connect and disconnect. **`Touch` is a platform capability and does not change during the session. On desktop, `Keyboard` and `Mouse` return the platform capability and are always true**".

| What you want to know | What to use | Basis |
|---|---|---|
| Which input the player is using right now (HUD layout, whether a button is needed) | `GetPlayerInput[Player].PreferredInputMethod` (`input_method` in `/Verse.org/Input`: KeyboardAndMouse / Gamepad / Touch). There is no change notification, so read it periodically | Declaration only (digest) |
| Whether the device supports touch (a capability that does not change during the session) | `player_input.AvailableInputDevices.Touch` | Declaration only (digest) |

- Unverified: whether `Touch` is true on devices that have touch plus another input, such as a Switch. This is a guess with no basis in the digest or in the records at hand, and it was not checked in a live session. Until it is checked, when switching UI by touch support, assume the case where it is also true on a Switch.
- Partially verified (only up to reading the digest and code; not checked in a live session): the Switch uses Joy-Con / Pro Controller so `PreferredInputMethod` treats it as Gamepad, and even on mobile the HUD uses the pad layout when a controller is connected.
- Because Keyboard / Mouse are always true on desktop, they cannot be used to test "is a keyboard connected" (digest declaration).
- Common to both: there is **no change-notification event for `PreferredInputMethod` in the v44.00 digest**. Read it once at the moment of display, or read it periodically (a Verse `Sleep` loop, for example 0.25 seconds). A design that "re-reads only when a request changes" does not follow a mid-session switch between touch and pad.
- As of v44.00 there is no UMG-only part that detects the input method -> detect it in Verse and pass it to the WBP's Visibility through a Verse field (logic).
- Do not use rendering-related checks (FeatureLevelSwitch, Niagara quality) in place of the input method, since the Switch may fall on the mobile side.
- The standard HUD's position cannot be read from Verse. Tentatively set screen ratios per `PreferredInputMethod` and adjust on a real device (note in your records that they are tentative values).

#### Reading once, and reading periodically
- Read once: decide at the moment the screen is shown and keep it while that screen is up (`ShowOnce`). It does not follow a switch of input method.
- Read periodically: read in a `Sleep` loop and update the UI only when it changes (`WatchInput`). End when `Player.IsActive[]` fails (the player left). The caller is a `spawn` in `OnBegin`.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Input }

# Example of reading whether the player is using touch
touch_ui_device<public> := class(creative_device):

    # Succeeds if the preferred input method is touch. Fails when it cannot be read (the player left, and so on)
    IsTouch(Player:player)<transacts><decides>:void =
        Input := GetPlayerInput[Player]
        Input.PreferredInputMethod = input_method.Touch

    # Read once: decide at the moment of display and keep it for that display
    ShowOnce(Player:player):void =
        if (IsTouch[Player]):
            Print("touch layout")
        else:
            Print("default layout")

    # Read periodically: update the UI only when it changes. Ends when the player leaves
    WatchInput(Player:player)<suspends>:void =
        var WasTouch:logic = logic{IsTouch[Player]}
        loop:
            Sleep(0.25)
            if (not Player.IsActive[]):
                return
            NowTouch := logic{IsTouch[Player]}
            if (NowTouch <> WasTouch):
                set WasTouch = NowTouch
                Print("input method changed")   # update the UI here

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            ShowOnce(Player)
            spawn{WatchInput(Player)}
```

### 2. Delivering a press from a touch button to Verse (Partially verified: only up to reading the implementation; not checked on real devices)
- Put `IA_CustomHotbarSlot2` / `3` and so on in the CustomButton's Triggering Input Action in the WBP to deliver the press to Verse, and attach/detach HotbarMapping with a per-player count (preventing double grants and missed removals). Use a separate Slot per button. A button whose Triggering Input Action is empty may not receive touches.
- Even when several HUDs are shown at once, attach and detach HotbarMapping with a per-player reference count so that a screen closed first does not stop other taps.
- For notches, show a duplicated widget whose margins are widened only on touch.

### 3. Keep separate guidance text for touch (Partially verified: only up to reading code and translation data)
- Hiding the ActionWidget (key icon) and frame image with a Visibility binding is a given. If the text assumes a key, like "press the key to clap", only the icon disappears and a sentence with a missing beginning is left. Keep the text under a separate key (for example, "Tap to clap!").
- Because there is no permanent interact button, cover the guidance plate itself with a transparent button to make a tap area. However, "Tap to ..." alone does not convey that the plate can be pressed, so we adopted a version that also says where.
- **Do not write positions in text or comments.** Text that said "READY at the top left" was left behind in comments and messages across several files when the button was moved to the top right.

### 4. Start with the standard interact prompt (the problem of not being able to start on a phone) (Partially verified: only the design; the reach distance is unmeasured)
- A custom input that starts with E from anywhere inside a range could not be started on a phone. The standard prompt creates an invisible box (`SM_VolumeBox`) derived from `basic_interactable_component` at runtime and narrows who sees it with `SetPresentableToPlayers` (it has no effect on level-placed entities).
- If the box is large, the camera ends up inside the box and the prompt does not appear, so stack boxes each one size larger. The reach distance is not in public documentation and was not measured.
- Whether to lean on the standard prompt or use a dedicated join button is a trade-off against the amount of work. There is an example where the standard-prompt method was later removed and replaced, on phones, with a round join button and an area key.

### 5. There are two routes for receiving the "E key" (Partially verified: cross-checking code against device settings)
- The ActionWidget icon is `IA_Interact`, but the Input Trigger device's "Creative Input Custom 6 (Interact)" is a different action and may differ from the standard key depending on the user's key settings. The "standard actions" selectable in an Input Trigger are only fire, aim, crouch, sprint and jump.
- The inputs on `(/Fortnite.com/Input:)Character` in Verse: Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Move (v44.00 digest; Interact, InteractMapping and Move have no `@experimental`). Replacing Custom 6 with a subscription to `Character.Interact` matches the icon in the guidance.
- However, the Enhanced Input version cannot "consume input", so using the held item and aiming also fire at the same time. Do not replace it where consumption is needed.
- If the open key's input action was in an input list that cannot be rewritten from MCP, have the key-side component request a swap to another action (for example, right click `IA_WeaponSecondary`). Add a condition not to open in ranges where right click collides with other features.

### 6. Decide the position and visibility of the built-in touch buttons (Official docs; not checked in a live session)
- Make the WBP root a Canvas and place one `Touch Control Layout Override` per button you want to move. Its settings are Action (Jump, Shoot, Aim, Crouch, Sprint and so on), Hide from Layout, Icon Override and Color Override. Buttons you did not place stay at their defaults. The position comes from the Canvas slot anchor, and **it is ignored unless Apply Canvas Transform is on**.
- Put that WBP into Override Touch Layout on a HUD Controller device and enable the device. To switch to another layout, enable another HUD Controller device pointing to another WBP. With no active Override Touch Layout, the default buttons return.
- Movable buttons are Jump, Shoot, Crouch, Reload, Secondary Ability, Sprint, Backpack, Map Ping, Toggle Autofire, Toggle Map, and the vehicle Boost, Horn, Brake, Aim, Brake/Coast, Switch Seat and Throttle.
- A hidden button cannot be pressed on touch devices. Do not hide controls your game needs.
- When Verse stops subscribing to a default action, the corresponding touch button is hidden automatically. A subscription to any of TriggerActivationEvent, BeginDetectEvent, DetectionOngoingEvent, EndDetectEvent or CancelActivationEvent of `input_events` counts.
- Per mapping, `player_input.RemoveInputMapping` hides the whole set and `AddInputMapping` brings it back. The existing mappings are TraversalMapping (movement and jumping) and RangedWeaponMapping (weapons).

### Differences by version
- Up to v43.12: the digest description of `available_input_devices` said "`Keyboard` and `Mouse` always have the same value because the engine bundles them as one capability" (it did not say they are always true on desktop).

## Anti-patterns
- Hiding the key icon and leaving the wording as is.
- Writing the position of a button in text or comments.
- Reading the input method once and fixing it (when you want to follow a mid-session switch).
- Switching on `AvailableInputDevices.Touch` and showing touch UI to someone playing a touch-capable device with a pad (`Touch` is a platform capability; digest (v44.00)).
- Detecting whether a PC has a keyboard with `AvailableInputDevices.Keyboard` / `Mouse` (always true on desktop; digest (v44.00)).

## Related
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
