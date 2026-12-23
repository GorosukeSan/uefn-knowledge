# Effect specifiers and no_rollback (avoiding error 3512)

> Summary: no_rollback operations (operations that cannot be rolled back) and `<suspends>` cannot be called from a failure context or a `<transacts>` context, which gives error 3512 "effects that are not allowed by its context". The restriction propagates to callers. Refer to this when deciding how to combine and place specifiers. Client-side prediction (`<predicts>` and `dictate:`, v44.10) is in section 9.
> Applies to: UEFN v44.10 (section 9; the rest v43.00 to v44.00) | Confidence: Official docs (sections 1, 6 and 8 are Build-verified (v43.00 to v43.10); section 7 is checked by an external checker and a build; section 9 rests on v44.10 builds, official docs and edit sessions; follow each item's marker)

Pages per specifier: [effects](../../verse-language/effects.md) / [suspends](../../verse-language/suspends.md) / [decides](../../verse-language/decides.md) / [transacts](../../verse-language/transacts.md) / [reads](../../verse-language/reads.md) / [writes](../../verse-language/writes.md) / [allocates](../../verse-language/allocates.md) / [computes](../../verse-language/computes.md) / [converges](../../verse-language/converges.md) / [predicts](../../verse-language/predicts.md)

## Problem / Background
- Effects propagate through call chains. A function that calls even one no_rollback function internally becomes no_rollback itself.
- Typical causes of 3512:
  - Calling a state-changing function of a device or manager class, such as `Activate` / `ChangeClass`, in an `if` condition.
  - Calling a `<localizes>` message function that has parameters inside a `<transacts>` / `<decides>` function or inside `option{}` (-> [LocalizedMessages](LocalizedMessages.md)).
  - Calling a no_rollback API such as currency consumption from a `<transacts>` event handler (for example `interactable_component.OnStarted`; in the v43 digest it is `OnStarted(Agent:agent)<transacts><decides>:void`, so its body is a failure context).
  - Calling a `<suspends>` function in an if condition.

## Solution

### 1. Receive the result in a normal statement first, then test it
```verse
# fragment
ActivateResult := TargetManager.Activate(Player, ID)   # call outside the condition
if (ActivateResult?):
    OnActivated()
```

#### When branching on the result of a no_rollback function / when returning success after waiting
```verse
using { /Verse.org/Simulation }

# A class that accepts activations. Call OnPressed from the button code and WaitForReady from the round code (a suspends context)
activation_manager<public> := class:
    ReadyEvent<public>:event(logic) = event(logic){}

    # No specifier = no_rollback (it calls Signal inside). Returns success as a logic
    Activate<public>(ID:int):logic =
        if (ID >= 0):
            ReadyEvent.Signal(true)
            true
        else:
            false

    # Caller: call the no_rollback function outside the condition and test only the result
    OnPressed<public>(ID:int):void =
        Activated := Activate(ID)
        if (Activated?):
            Print("activated")

    # A <decides> function that only checks. It cannot be combined with <suspends>, so keep it separate
    IsValidID<public>(ID:int)<decides><transacts>:void =
        ID >= 0

    # When returning success after waiting: <suspends><decides> cannot be written, so return a logic
    WaitForReady<public>(ID:int)<suspends>:logic =
        Ready := ReadyEvent.Await()   # receive the suspends call outside the condition
        logic{Ready?, IsValidID[ID]}
```
(type-checked, v44.00)
- Real example (Build-verified (v43.10)): a custom function that sends a `scene_event` internally to ask for an answer (`SendUp` / `SendDown` have no specifier in the v43.10 digest = no_rollback), and a custom function that wraps `SpawnProp` (`SpawnProp` itself is `<transacts>`, but a wrapping function without a specifier defaults to no_rollback; see 6) are no_rollback, so calling them in a failure context such as `if (T := Entity.QueryX(Agent)?)` gives 3512. Receive it in a normal statement, `Result := Entity.QueryX(Agent)`, and then use `if (T := Result?)`.

### 2. Put processing that contains no_rollback on the "success event" side
In a callback that requires `<transacts>` (for example a start handler), only decide; do the no_rollback main processing on the subscriber side of a success/completion event (`SucceededEvent` etc.).
Unverified (may have changed since v43): in v43, `OnStarted` of basic_interactable changed to be called at the "start" of a long press. A design that placed completion handling in `OnStarted` must move it to `SucceededEvent`, which is the same direction as this principle.

### 3. Rules for combining specifiers
- `<suspends>` and `<decides>` cannot be combined (3656). A function that waits and then returns success or failure should return `logic` / `?T` / `result`. Writing a `<suspends>` call in an if condition, such as `if (X := Event.Await())`, is also 3512 (receive it in a local first, then test).
- The conventional order is `<decides><transacts>`.
- Standard APIs without a specifier are no_rollback and cannot be called inside `<decides>` / `<transacts>`. Example: `inventory_component.GetEquippedItems():[]entity` (no specifier in the v43 digest). To look at equipped items inside a failure context, use `FindItems(item_component)` plus `IsEquipped[]` on each item (both are `<reads>`) (Partially verified (v43.00). Checked with an external type checker; not checked in a UEFN build).
- Some read-only failable functions exist, such as `<reads><decides>` (for example `player.IsActive`).
- A failable expression cannot be written inside a `do:` block. Move it to a for generator clause or to an if.

### 4. Make creation functions non-decides and return an option
For irreversible operations such as adding entities (`AddEntities`) or using an ability (`Use`), only the check (`CanUse[...]`) goes in the condition, and the body is called outside the condition. Make creation functions "non-decides and return an option", such as `SpawnItem():?item_component`.

### 5. Supplement from the official documentation (Book of Verse)
- (Official docs) `<computes>` / `<transacts>` / `<converges>` are mutually exclusive; only one may be used. `<suspends>` / `<decides>` / `<reads>` / `<writes>` / `<allocates>` can be combined. Duplicating the same specifier is also an error.
- (Official docs) Combining `<suspends>` and `<decides>` is 3656. Split the check into a `<decides>` function and call it from the suspends function with `if (Check[X])`.
- (Official docs) Calling a `<decides>` function with parentheses, `F(x)`, is 3511. Use `[]` for calls that can fail and `()` for calls that cannot. The kind of bracket tells you whether a failure context is required.
- (Official docs) A suspends function cannot be called inside a failure context (`if (V := AsyncGet()?)` is 3512). Receive it first and then test (the form in 1).
- (Official docs) Reading a var requires `<reads>`, and `set` requires `<reads><writes>` (in effect `<transacts>`). A `<computes>` function cannot read a var. Suspect this first when you get an insufficient-effect error.
- (Official docs) An `if` condition absorbs failure, and `spawn{}` absorbs suspends. `option{}` turns failure into a value.
- (Official docs) For function types, "fewer effects is the subtype". A `<computes>` function can be assigned to a `<transacts>` or `<computes><decides>` type, but not the other way round (3509). If you choose a function value with a condition, the effects become the union, and if either side is `<decides>` the call needs `[]`. If you declare a callback parameter type broadly as `<transacts><decides>`, both pure functions and failing functions can be passed.
```verse
using { /Verse.org/Simulation }

# Takes a function and maps the values, dropping elements that fail (placed directly in a module)
KeepMapped<public>(Values:[]int, Fn(:int)<transacts><decides>:int):[]int =
    for (V : Values, R := Fn[V]) do R      # elements that fail drop out of the result

# Halves an even number. Fails on an odd number
HalfIfEven<public>(V:int)<computes><decides>:int =
    Mod[V, 2] = 0
    Quotient[V, 2]

# A function that cannot fail
Double<public>(V:int)<computes>:int = V * 2

# The calling class
mapper_demo<public> := class:
    Run<public>():void =
        Halves := KeepMapped(array{1, 2, 3, 4}, HalfIfEven)
        Doubled := KeepMapped(array{1, 2, 3}, Double)   # a function that cannot fail can be passed to the same parameter
        Print("{Halves.Length} / {Doubled.Length}")
```
(type-checked, v44.00)
- (Official docs) `<converges>` is only for native functions, abstract methods and type signatures, and cannot be put on the implementation of your own function. Do not imitate the `<converges>` that appears in the digest.
- (Official docs) Inside `defer`, suspends, failable expressions and `return` cannot be used (-> [DeferCleanup](DeferCleanup.md)).
- Rules for changing the effects of a published function -> [PublishCompatibilityRules](PublishCompatibilityRules.md).

### 6. The default effect of a function without a specifier is no_rollback (Build-verified (v43.00))
- Calling your own function that has no specifier from an if condition (a failure context) gives 3512 "calls a function with the no_rollback effect". A function with `<transacts>` and a `<decides><transacts>` function pass when called in the same place. **No specifier = no_rollback** (Build-verified on v43.00).
- Therefore, state `<transacts>` explicitly on functions called from a failure context or from a class `block:`. Plan on not calling standard APIs without specifiers (`event.Signal`, `playable.Play`, etc.) inside `<transacts>` functions or failure contexts.
- Adding a specifier replaces only the bits of its own family (adding `<reads>` drops writes and allocates).
- Some passages of the Book of Verse treat "no specifier" as equivalent to `<transacts>` (cannot fail), but in the v43.00 build it was treated as no_rollback (3512). Treat actual behaviour as the reference.

### 7. State `<transacts>` explicitly on helpers that only read or write state (Verified (v43.10): an external type checker and BuildAll agreed)
- When a specifier was forgotten on a small helper written for derived classes, it became no_rollback and could not be called from the `<transacts>` / `<decides>` side, and stopped at type checking (same reason as 6; with `<transacts>` added, UEFN BuildAll also passed). Give functions that only read or write state `<transacts>` from the start (`<reads>` and so on if they only read).
```verse
using { /Verse.org/Simulation }

# A class holding the remaining energy. Call UseAbility from the code that uses an ability
energy_state<public> := class:
    var Current<public>:int = 100

    # Give <transacts> even to a helper that only writes state (without it, it is no_rollback)
    Reduce<public>(Amount:int)<transacts>:void =
        set Current = Max(Current - Amount, 0)

    # Reduce can be called from inside a failure context. If there is not enough, it fails and the subtraction is undone
    TrySpend<public>(Amount:int)<decides><transacts>:void =
        Amount <= Current
        Reduce(Amount)

    # Caller: call it in an if condition; the subtraction stays only on success
    UseAbility<public>():void =
        if (TrySpend[30]):
            Print("used it ({Current} left)")
        else:
            Print("not enough energy")
```
(type-checked, v44.00)

### 8. Attaching components (`AddComponents`) is also no_rollback. Your own function that is no_rollback cannot be called in an if condition (Build-verified (v43.00 to v43.10))
- Putting the attach in a condition, as in `if (Entity.AddComponents(…))` in an upgrade process, is an error. Restructure into a normal branch and do any check that may fail in a separate variable. Do not put state-changing processing inside a failable condition.
- The same happens when your own "helper that returns a result" carries the no_rollback effect: calling it in an `if` condition gives 3512. Receive the result in a variable first, then test.
```verse
# fragment
Result := ApplyUpgrade(Target)      # no_rollback. Call outside the condition
if (Result.IsOk?):
    # test
```
- If you want more "functions callable inside an if condition", first check whether the function can take `<transacts>` (-> 7).
- A component passed to `AddComponents` must be one created for that entity (from the v44.00 digest description. Moving it to a different entity produces an error log in v44.00 -> step 6 of [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)).

### 9. `<predicts>` (client-side prediction)
Usable in user code from v44.10. This section is based, for v44.10, on builds, the official documentation "Execute Client-Side Verse with Predicts" and edit sessions (1 and 2 players); only 9-5 comes from the descriptions in the v44.00 digest.

#### 9-1. How to write it (Build-verified (v44.10))
- According to the v44.10 release notes, a member function marked `<predicts>` runs immediately on the player's device, and the server runs the same function to settle the values. If the prediction and the server result differ, the server is right.
- Put anything that affects fairness (rewards, damage, eliminations and so on) in a `dictate:` block.
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# A device that counts hits. To run it on the client too, call it from a subscription to an input event or PrePhysics (9-3)
predicted_hit_device := class(creative_device):
    var Score<public>:int = 0       # ordinary var
    var Local<predicts>:int = 0     # var that the predicting side can write

    OnHit<public>()<predicts>:void =
        set Local += 1              # a <predicts> var can be written outside dictate:
        dictate:
            set Score += 1          # an ordinary var only inside dictate:
```
(the body apart from the `using` lines is Build-verified (v44.10))

Forms that give 3512 (counter-examples; Build-verified (v44.10)):
- In a `<predicts>` function, writing an ordinary `var` outside `dictate:` -> "data access has the 'dictates' effect, which is not allowed by its context".
- Outside `dictate:` (inside a `<predicts>` function), calling a function that is not `<predicts>` -> "calls a function … that has the 'transacts' effect, which is not allowed".

Writing `dictate:` inside a function without `<predicts>` gave no error (what it means is Unverified).

Standard APIs marked `<predicts>` (declared in the v44.10 digest; callable from a `<predicts>` function):
- Output: `Print` (both Verse and log), `log.DefaultLevel`, `ToDiagnostic`, `Err`.
- Math: `Floor` `Ceil` `Round` `Int` `Clamp` `Min` `Max` `Mod` `Quotient` `Sgn` `Pow` `Log` `Lerp` `ArcTan`, trigonometric functions and others, `IsAlmostEqual` `IsAlmostZero` `IsFinite`, `ToString(float)`, `Easing.Linear`.
- Type fields: `vector3` (both UnrealEngine and Verse SpatialMath), `vector2` / `vector2i`, `transform`, `color` / `color_alpha`, and the vector2 operators.
- Scene Graph: `GetComponent` / `GetComponents` / `FindAncestorComponents` / `FindDescendantComponents` / `GetGlobalTransform` / `SetGlobalTransform` / `IsInScene` of `entity`, `component.Entity` / `IsInScene`, `particle_system_component.Play/Stop`, `sound_component.Play/Stop`, and the 5 events of `input_events`.

`creative_device` gained `@predicts_compatible` (declared in the v44.10 digest).

#### 9-2. Language rules (Verified (v44.10): builds plus official docs and edit sessions; both passing and failing cases were checked)
- **Where it can be put**: `struct<predicts>` (`class<predicts>` and `interface<predicts>` give 3565 "only allowed on structs"), `var X<predicts>` as a member of a class or struct (a module-level var gives 3604), member functions, module-level functions and interface methods. `@predicts_compatible` cannot be put on your own class (3593). It cannot be put on parametric (`(t:type)`) structs, functions or fields (3502). On a local variable it gives 3604. Unmarked local variables, parameters and module constants can be used as they are inside a `<predicts>` function. It can also be put on an `@editable` field of a `creative_device`.
- **override**: overriding a non-predicts parent function with a `<predicts>` child is allowed. The reverse (parent `<predicts>`, child not) is treated as a different function and gives 3532 / 3523. A field that overrides a `<predicts>` parent field becomes `<predicts>` automatically, and writing `<predicts>` on the override gives 3523 "inherited from the data member it overrides".
- **Types of `var X<predicts>`**: `int`, `float`, `logic`, enum, `?T`, `vector3`, `transform`, `?entity`, a reference to your own class (including `class<computes>`) and structs are allowed. Even if a class reference is synchronized, non-`<predicts>` fields of the referenced object are not (Official docs). `[]T`, `[K]V` and `string` give 3502 "not supported yet".
- **Not allowed inside a `<predicts>` function (3512)**: reading an ordinary `var` (not only writing), `Sleep`, `GetSimulationElapsedTime`, `spawn`, creating `entity{}`, your own class or an ordinary struct (creating a `struct<predicts>` is allowed), `entity.AddComponents`, and `(super:)OnBeginSimulation()`. Put anything that touches ordinary vars inside `dictate:`.
- **Add `<transacts>` to your own `<predicts>` function that is called from an if**: your own `<predicts>` function without `<transacts>` (`<predicts>` only, or `<predicts><decides>`) is treated as `no_rollback`, and calling it from a failable context such as an if condition gives 3512 "has the 'no_rollback' effect". Calling a `<predicts><decides><transacts>` one as `if (F[])`, or a `<predicts><transacts>:logic` one as `if (F()?)`, works. `<transacts>` is needed even for a check that changes no state. Standard APIs such as `Floor[]` can be used in an if as they are.
- **`dictate:`**: can be written in an if, nested, in brace form `dictate { … }`, and in an if condition. Inside it you can `spawn` and write ordinary vars. It returns no value (`X := dictate: …` is 3510). Reading an ordinary var after leaving it gives 3512. Writing it inside a `<computes>` function gives 3512.
- **Input**: a `<predicts>` handler (`(Payload:tuple(player, logic))<predicts>:void`) can be passed directly to `GetInputEvents(Action).BeginDetectEvent.Subscribe(Handler)` (the `input_events` events became `<predicts>` in v44.10).

#### 9-3. What is predicted, and how to write for it
- What is predicted is `<predicts>` member functions subscribed to `/Verse.org/Input` input events and to `TickEvents.PrePhysics` / `PostPhysics` (Official docs; input events and `PrePhysics` are Verified in edit sessions). A `<predicts>` function called from a server loop did not run on the client.
- Mesh overlaps, device events and device operations run only on the server. Keep device references in ordinary fields and use them inside `dictate:`. Custom input actions and predicted cameras cannot be used (as of v44.10). With the island's Enable Physics (Beta) On, `<predicts>` is disabled (Official docs).
- transform (Official docs):
  - Read only: the root of a Fortnite character, and entities that follow something else.
  - Neither read nor write: entities with `keyframed_movement_component`, and those that follow an actor or device.
  - A disallowed operation stops at that line on the client (an error in the log). An entity that is not synchronized stops without an error. In both cases the server side keeps running, so it looks as if prediction is not working.
- Recommendations (Official docs):
  - Multiply movement by DeltaTime.
  - Put input values into `<predicts>` fields and use them on tick.
  - Do not rely on tick execution order (it can differ between client and server).
  - Keep long timers and cooldowns on the server and share only states such as "ready" through `<predicts>` fields.
  - Call `Play()` / `Stop()` on looping sounds only when the state changes.
  - Judge immediate triggers by distance.
  - Create objects on the server beforehand and show or hide them from the predicting side. Check stored entities with `IsInScene[]`.
  - Do not branch on client versus server.
  - Keep `<predicts>` fields to a minimum.
- Cost (Official docs): predicted code has no per-frame time budget. Heavy calls are stopped, and if this continues `<predicts>` is automatically disabled for that player, falling back to server-only execution (in edit sessions, only a warning).
- The network stats overlay has a line showing whether client-side `<predicts>` is `Predicts: On` or `Auto-disabled`. When prediction does not work, look at this line first (`Predicts: On` was seen on PC and Switch 2; the auto-disabled display is Unverified).

#### 9-4. Runtime behaviour (edit sessions, v44.10)
One client (Verified (v44.10): both server and client logs):
- What runs on the client is `<predicts>` functions subscribed to input events and `TickEvents.PrePhysics`. `<predicts>` functions called from a server loop and the like, the inside of `dictate:`, and work spawned from there do not run on the client.
- When the server and client write the same `<predicts>` var, the server value is settled in ordinary execution order and the client is replaced by it. A value written by prediction may be overwritten later, but the server value is never rolled back to the predicted one.
- Even when stacking `+= 1` in prediction and `+= 10` on the server only, the predicted part is never added twice. The client shows "the value settled on the server plus its own inputs not yet settled".
- **Predicted code runs many times for one input**: every time the server's settlement arrives, it redoes from the frames not yet settled. One press ran the handler 5 to 7 times, and `Print` appeared every time. While there is input, predicted tick code also runs repeatedly. If you put counting or logging in predicted code, the counts will not match on the client. Put anything whose count matters inside `dictate:`.

Two players (PC and Switch 2; server log and the PC client log):
- On your own device, handlers for the other player's input run too. Another player's input arrives through the server and is applied by re-running from the frame it arrives, so it shows later than your own (about 60 ms in that session).
- Even when two players add to the same `<predicts>` var at once, nothing was lost or added twice.
- Visually, your own actions are quick and the other player's move as if smoothed (seen by eye).
- When the game ended and started again (it happened when the second player rejoined from the spectator screen), the device `OnBegin` ran again but the component `OnBeginSimulation` did not. There was a case where `PlayerAddedEvent` arrived twice for the same player and input was connected twice (Partially verified). When connecting input, remember per player whether it is already connected.

Design premise: assume there is no way to keep a per-player value only on the client. According to the official documentation, the server synchronizes, within that player's scope, what was subscribed and what can be reached through `<predicts>` fields. For things that should be at a different position per player, keep a separate entity (or value) per player on the server.

#### 9-5. Rules for reading and writing transforms from the predicting side (description in the v44.00 digest; runtime behaviour Unverified)
The v44.00 digest added rules to the descriptions of `GetGlobalTransform` / `SetGlobalTransform` for "when called on the client from `<predicts>` code" (whether the v44.10 digest changes them was not checked).
- `SetGlobalTransform`: a new transform_component cannot be added from client-side `<predicts>`. Attach transform_component to entities you move by prediction outside `<predicts>` (for example during construction on the server).
- Calling `SetGlobalTransform` on the client moves only the local copy, which is later confirmed or corrected by the replicated value. A transform driven from outside Scene Graph, such as character movement, is reverted to the server value later even if you write it.
- A transform that follows (itself or through an ancestor) an origin other than an entity is refused for reads and writes from `<predicts>` (because that origin cannot be rolled back during re-simulation).
- `entity.IsInScene[]` (added in v44.00) is documented as callable from `<predicts>`. Code that keeps holding a reference to an entity should check with it before reading.
- `player_input.GetInputEvents` is documented as "subscribe during server setup; handlers marked `<predicts>` also run on the client".

## Anti-patterns
- Making the check function itself no_rollback just to get rid of 3512, then having to rewrite every caller (separate "check" from "execute" early).
- Trying to write `<suspends><decides>`.

## Related
- [LocalizedMessages.md](LocalizedMessages.md)
- [DeferCleanup.md](DeferCleanup.md)
- [PublishCompatibilityRules.md](PublishCompatibilityRules.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../02_SceneGraphDesign/OneComponentPerBasePerEntity.md](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
