# Gotchas in the behaviour of APIs called from Verse

> Summary: A list of API behaviours you cannot read from types or signatures: the same event arriving on both press and release, an infinite setting becoming Error, units being m/s, calls that never return, type limits on AI response structs, and completing immediately at progress 0. It covers only what the calling Verse side must watch for (the design of the features themselves belongs to other categories).
> Applies to: UEFN v44.00 | Confidence: Partially verified (follow each item's marker; items without a marker are results seen in the editor. v44.00 content is from the digest and release notes)

## Problem / Background
Things that the digest's type information alone does not reveal and that were noticed only in the editor.

## Solution

### 1. One event fires for two kinds of state
- The input `TriggerActivationEvent` also arrives when the key is released. If you only want the moment of pressing, use `BeginDetectEvent.Await()` (a double handling occurred in which closing a dialog also closed the screen beneath it). The symptom and fix are verified in the editor; the cause is not settled (details in step 2 of [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)).
- `fort_character.CrouchedEvent()` fires both when crouching and when standing up. Tell them apart with the second tuple element (logic): `if (Payload(1)?)`.
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }

# Counts only the moment of crouching (the same event also arrives on standing up)
crouch_counter<public> := class:
    var CrouchCount<private>:int = 0

    # Called by whoever gets the character (spawn handling, etc.). Cancel the return value to stop listening
    Watch<public>(Character:fort_character):cancelable =
        Character.CrouchedEvent().Subscribe(OnCrouchChanged)

    # Payload is (character, true when crouched / false when standing)
    OnCrouchChanged(Payload:tuple(fort_character, logic)):void =
        if (Payload(1)?):
            set CrouchCount += 1
```
(type-checked, v44.00)

### 2. `PlayCount := -1.0` of `play_animation_controller.Play` is Error
An infinite-loop setting goes to `play_animation_state.Error` right after playback starts and nothing plays. Pass a large finite value such as 1000 (make it `@editable`). A still pose can be held for a long time by playing once with a tiny `PlayRate` (0.001). In case a blend setting gives Error, prepare a fallback that retries without blending.

### 3. Units and preconditions for physics
`SetLinearVelocity` does nothing if physics is disabled. The unit is m/s (passing a value in cm/s will not make it fly).

### 4. Suspends APIs that never return / take a long time
- Passing the base `entitlement` type to `GetPurchasedEntitlements` never returns. Pass a concrete type.
- `BuyOffer` does not return until the purchase screen closes. Spawn it from the handler and do not accept another request while the same player is being processed.
- All entitlement APIs (Buy / Grant / Consume / GetPurchased) are suspends.
- V-Bucks purchases work only on a published island; an editing session lets you check only the screen flow.

### 5. Values hidden by internal
There is no way to read an offer's price and show it on screen. In the v43 digest `offer.Price` is of type `price_dimension` (`<epic_internal>`), and `price_vbucks` is `class<final><computes><internal>` (no `<castable>`). `GetPriceVBucks(P:price_vbucks):float` is public, but you can only pass it a value you made yourself with `MakePriceVBucks(amount)`. For the amount you display, keep the same constant you set on the offer and show that. That `price_dimension` cannot be cast to `price_vbucks` is Unverified (an inference from the absence of `<castable>`).

### 6. Type of device reference fields
There is a case where putting an optional device (`?xxx_device = false`) in `@editable` and setting it in the editor crashed. With a default value (`xxx_device = xxx_device{}`) it did not happen, but the cause is not confirmed (Unverified). A field with a default value calls a dummy and does nothing when unset, so you cannot log "not set".
Unverified (may have changed since v43): the v43.00 release notes list a fix for the bug "putting a device in an optional `@editable` crashes". The reason to avoid the option type has probably gone.

### 7. Granting/removing a standard power-up indefinitely
Grant indefinitely with `SetDuration(-1.0)` + `Pickup`; remove with `SetDuration(0.1)` + `Pickup` (only while `HasEffect`).

### 7b. You cannot put `string` in the response struct of `ai_session.Prompt`
The fields of the struct passed to `Persona.GetAISession().Prompt(message, response_type)` can be **only numbers, `message`, `logic`, enums, `agent`, and structs / arrays of those** (API reference. Verified (v43.00)). Use the `message` type for text answers and an empty `<localizes>` message as the default. The result is `GetSuccess[]` / `GetError[]`. For usage see step 5 of [04_Gameplay_Platform/ConversationsAndPersonaNpc](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md).

### 7b2. Verse cannot read components of an NPC that has no behaviour
If the NPC definition (custom NPC type) does not specify a Verse `npc_behavior`, `GetComponent[...]` / `FindDescendantComponents` on the `agent` of an NPC produced by a spawner all fail (no error; it just looks unresponsive. Verified (v43.00)). Even for an NPC that needs no movement, specify a behaviour that only does `Sleep(Inf)` in `OnBegin`. See step 6 of [04_Gameplay_Platform/NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md).

### 7c. Choose the pool with `health_component.GetHealthPool[tag]`
`GetHealthPools()[0]` returns a different pool if another feature added another pool to the same entity. Tag the pool and fetch it with `GetHealthPool[pool_tag]` (`<decides>`; fails if absent). In v44.00 `@experimental` was removed from `/UnrealEngine.com/HealthPipeline` and it can be published (digest (v44.00), release notes (v44.00)).
- Pools cannot be set in Details or archetypes. `health_component.HealthPools` (@editable) was removed in v44.00, and pools are added in code such as `AddHealthPool`. Pool values saved on placed entities are discarded (release notes (v44.00)).
- `health_adjustment_context.Contributors` was renamed to `Participants` (digest (v44.00)).
- Known limitations (as stated in the release notes (v44.00); not confirmed in the editor): Add/RemoveHealthPool has no effect on wildlife and shields do not absorb. Fortnite health has no effect outside NPC templates. Some weapons do not affect entities. Damage over time is applied only once, when it is applied.
- For the whole health pipeline, see [04_Gameplay_Platform/HealthPipeline](../04_Gameplay_Platform/HealthPipeline.md).

### 7d. `progress_objective` completes at Progress >= RequiredProgress
The boundary is "greater than or equal". If RequiredProgress is 0 it completes the moment it is activated. If you hold it as @editable, set a lower bound of 1 with `@editable_number(int){MinValue := option{1}}` (Verified (v43.00)).
- Even without Activate, reaching RequiredProgress with `SetProgress` makes it Complete (Verified (v43.00)). If "progress before starting must not count", check State on the calling side.
- `objective.Complete` is not idempotent. A second Complete also returns ok and `OnComplete` is called again. Complete also succeeds on an objective that was never activated (Verified (v43.00)). Restrict completion processing such as rewards to once with your own flag. A second `Activate` returns err. For the design of whole quests, see `../04_Gameplay_Platform`.

### 8. Check availability in the digest (declarations in the digest)
- APIs in the digest carry `@available {MinUploadedAtFNVersion := ...}`, which shows the FN version in which they became available, and `@experimental`, which marks experimental features.
  - `@available{MinUploadedAtFNVersion := 4300}` means "visible only to projects uploaded at v43.00 or later". For old islands the same name is treated as nonexistent.
  - According to the release notes (v44.00), warning 2304 means "a project that uses an experimental feature cannot be published". However, **2304 did not appear at build time in v43.00. How it is handled at publish time is not confirmed** (Unverified). BuildAll of code using `timer` / `health_adjustment_modifier_stack` / `camera_lens` (all `@experimental`) gave 0 warnings and it also ran in an editing session (Verified (v43.00)). Even if the build has 0 warnings, that does not mean you are not using anything experimental. For an island you will publish, check `@experimental` in the digest and prepare a non-experimental alternative.
  - Examples of `@experimental` items in the v44.00 digest: `timer` / `playable` in `/Verse.org/Verse` (-> [TimerAndPlayable](TimerAndPlayable.md)), `classifiable_subset`, Scene Graph Input (`player_input.Subscribe` / `AddMapping`, `input_event`), `/Verse.org/Navigation`, `MakeEntityHandle`, `fort_field_of_view_camera_modifier`, LootPools, `guard_template`. They work in an editing session.
  - Items whose `@experimental` was removed in v44.00 (digest (v44.00); the release notes say they can be published): the whole set of Scene Graph cameras (`camera_component`, perspective / orthographic / physical, director, `camera_modifier(_stack)`, blend, `fort_*_camera_modifier` in `/Fortnite.com/SceneGraphCameras`), the whole HealthPipeline, `fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`, `modifier` / `modifier_stack`. Whether publishing actually passed is not confirmed.
- Whether something is usable is decided not only by `<public>` but also by `<epic_internal>`.
  - If a function or field has `<epic_internal>`, it cannot be used from creator code even if it is visible in the digest (for example `task.Cancel` gives 3593; Build-verified (v43.00)).
  - When `<epic_internal>` is on the type itself (for example `clock`), write your code so that it does not implement the type in your own class or create it with `x{}` (Unverified).
- A class that inherits `client_id` in the WebAPI is treated as a secret used as a configuration key on the backend side and must not be made public (the digest comment warns about this).

### 9. UI event names stop arriving when another widget has a name that differs only in case (Partially verified. The mechanism of naming is an inference)
- The OK button's event stopped arriving every time from the point when a widget on another screen was given `OkEvent` (spelled differently only in case), and the screen closed by timeout. Renaming restored it. UE names (FName) are case-insensitive and are unified to the spelling registered first, so it appears that the Verse-side event name no longer matched the call target on the screen side (inference). Both the build and the editor pass.
- When "pressing does not reach Verse", before suspecting an image that steals clicks, search all event names in the digest for duplicates ignoring case. Make UI event names unique across the project including case.

### 10. Check `IsValid[]` before touching a `creative_prop` (declared in the digest)
- The description of `creative_object.GetTransform` in the v44.00 digest says to check `IsValid` first if the object may have been disposed or destroyed, otherwise a runtime error results. For props that can break or that you may `Dispose()`, wrap access in `if (Prop.IsValid[]):` after every wait (`Sleep` / `Await`) and every time you take one out of an array.
- In older versions there was a report that `IsValid[]` of a spawned prop always succeeded. How it behaves in the current version is Unverified.

### 11. `GetPlayspace()` can also be called outside a creative_device (declared in the digest; Unverified in a live session)
- The declaration is `(CreativeObject:creative_object_interface).GetPlayspace()<transacts>`. Inside an `npc_behavior` or an ordinary class as well, you can call `MyDevice.GetPlayspace()` on a device or prop reference you hold. From an entity, use `GetPlayspaceForEntity[]`.

## Anti-patterns
- Using `TriggerActivationEvent` to detect a press.
- Bringing in conventions from other engines, such as "loop playback = -1".
- Putting `string` in the response struct of `Prompt` / hard-coding `GetHealthPools()[0]` / an @editable that allows `RequiredProgress` to be 0.

## Related
- [TimerAndPlayable.md](TimerAndPlayable.md)
- [../03_UI_Presentation/MenuInputMapping.md](../03_UI_Presentation/MenuInputMapping.md)
- [../04_Gameplay_Platform/ConversationsAndPersonaNpc.md](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
- [../04_Gameplay_Platform/NpcSpawnerDevices.md](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [../04_Gameplay_Platform/HealthPipeline.md](../04_Gameplay_Platform/HealthPipeline.md)
