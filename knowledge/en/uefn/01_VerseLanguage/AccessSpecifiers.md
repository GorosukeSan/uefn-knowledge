# Access specifiers (default is internal, separating read and write, visibility along the whole path)

> Summary: With no specifier, a member is internal (visible only inside the same module), and using it from outside is an error (the v44.10 type checker reports "Invalid access", 3593; disputed: another record says 3506 "Unknown identifier"). `var<private> X<public>` makes a field that outsiders can read but not write. To use something from outside, every module along the path must be visible, not just the member. Refer to this when deciding what to make public.
> Applies to: UEFN v43.00 | Confidence: Official docs (except section 6)

Pages per specifier: [public](../../verse-language/public.md) / [internal](../../verse-language/internal.md) / [protected](../../verse-language/protected.md) / [private](../../verse-language/private.md) / [scoped](../../verse-language/scoped.md)

## Problem / Background
- Forgetting `<public>` shows up as an error on the using side, so the cause is hard to spot.
- Even if a member is public, it cannot be used from outside when the module containing it is internal.
- A public `var` can be freely overwritten from outside, breaking invariants.

## Solution

### 1. The default is internal (Official docs)
This includes class members: no specifier means internal (not private). Mark anything used from other modules with `<public>` explicitly. The error number for using an unmarked (internal) member from outside is 3593 with the type checker (v44.10) and 3506 in another record (disputed; not checked with a UEFN build). Using a class's `<private>` / `<protected>` members from outside also gives "Invalid access of private / protected data" (3593) (Build-verified (v44.10)).

### 2. Separate reading from writing (Official docs)
```verse
using { /Verse.org/Simulation }

# Put <public> on the modules along the path too (3)
economy<public> := module:
    # A field readable from outside but not writable. Writes go only through Deposit / TrySpend
    wallet<public> := class:
        var<private> Balance<public>:int = 0

        Deposit<public>(Amount:int)<transacts>:void =
            set Balance += Amount

        TrySpend<public>(Amount:int)<decides><transacts>:void =
            Amount <= Balance
            set Balance -= Amount

# A class in another module. Call Refresh from the HUD update code and Buy from the purchase code
wallet_hud<public> := class:
    Wallet<public>:economy.wallet = economy.wallet{}

    Refresh<public>():void =
        Print("gold {Wallet.Balance}")   # reading is allowed

    Buy<public>(Price:int):void =
        # set Wallet.Balance -= Price cannot be written (type error). Call the public entry point
        if (Wallet.TrySpend[Price]):
            Refresh()
```
(type-checked, v44.00)
The write scope must be no wider than the read scope. Make public mutable state take this shape by default. Examples of `var<protected> X<public>` / `var<internal> X<public>` also appear in the v43.00 digest of the standard API.

### 3. Every step of the path must be visible (Official docs)
To use `Game.Systems.MaxPlayers` from outside, the `Systems` module also needs `<public>`. When declaring an asset-folder module as public (see section 4 of [NameResolutionAndModules](NameResolutionAndModules.md)), put `<public>` on every level from parent to child.

### 4. Where specifiers can be used (Official docs)
- `<protected>` / `<private>` only mean something inside a class / interface. Putting protected on a module-scope definition is an error.
- A type alias can only take `<public>` and `<internal>` (`<protected>` cannot be used). You cannot make a public alias of an internal type.
- As of v43.00 we have not checked whether `<scoped{...}>` (exposing to specific modules only) or getter / setter accessors can be used in UEFN user code (Unverified).

### 5. Start with a narrow scope (Official docs)
Visibility can be widened but not narrowed (public to private breaks compatibility). Start with internal, and make things public once the API has settled (see [PublishCompatibilityRules](PublishCompatibilityRules.md)).

### 6. `class<unique><internal>` makes only the constructor internal (Partially verified: checked only with an external type checker against the v43.00 digest, not in a UEFN build)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The library-side module
tasks<public> := module:
    # The type is visible from outside (usable as a return, parameter or field type), but task_runner{} cannot be created from outside
    task_runner<public> := class<unique><internal>:
        Owner<public>:entity          # a field cannot be narrower than the constructor

        Run<public>()<suspends>:void =
            Sleep(1.0)

    # Only the library-side function creates it
    StartRunner<public>(Owner:entity):task_runner =
        task_runner{Owner := Owner}

# The user-side component. When simulation starts, it receives a runner from the library function and uses it
task_user_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Runner := tasks.StartRunner(Entity)   # it can be received as a type
        Runner.Run()
```
(type-checked, v44.00)
- Use this for "classes only the library creates at run time". Users can receive the type but cannot construct it.
- **A field's visibility cannot be narrower than the constructor's** (3593, "Data member … less accessible than the constructor"). It appears when you put `<private>` on a field of a `class<internal>`. A field that has a default value can be narrower, though (Build-verified (v44.10)). To expose read-only access, use a scope at least as wide as the constructor, such as `var<internal> X<public>`, instead of `var<private> X<public>`.
- `<internal>` members are **also visible from the Kit submodules (subfolders) of the same System module**. Helper functions and internal events inside a System can stay `<internal>`; there is no need to make them `<public>` for the Kits.

## Anti-patterns
- Making a field `var X<public>` when outsiders only need to read it.
- Putting `<public>` on members inside a module but forgetting it on the module itself.
- Making a field with no default narrower than the class constructor (such as making a field of a `class<internal>` `<private>`; 3593).

## Related
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [PublishCompatibilityRules](PublishCompatibilityRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
