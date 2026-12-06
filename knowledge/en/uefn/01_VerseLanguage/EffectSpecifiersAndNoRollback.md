# Effect specifiers and no_rollback (avoiding error 3512)

> Summary: no_rollback operations (operations that cannot be rolled back) and `<suspends>` cannot be called from a failure context or a `<transacts>` context, which gives error 3512 "effects that are not allowed by its context". The restriction propagates to callers. Refer to this when deciding how to combine and place specifiers.
> Applies to: UEFN v44.00 | Confidence: Official docs (sections 1, 6 and 8 are Build-verified (v43.00 to v43.10); section 7 is checked by an external checker and a build; section 9 rests only on the declarations in the v44.00 digest)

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

### 9. Rules for reading and writing transforms from `<predicts>` (client side) (description in the v44.00 digest; runtime behaviour not verified)
The v44.00 digest added rules to the descriptions of `GetGlobalTransform` / `SetGlobalTransform` for "when called on the client from `<predicts>` code". Whether you can write `<predicts>` in user code is unconfirmed as of v44.00 (only one declaration carries `<predicts>`, and it is `<epic_internal>`), but we keep the rules as a premise for designing prediction.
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
