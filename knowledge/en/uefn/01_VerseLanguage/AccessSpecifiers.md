# Access specifiers (default is internal, separating read and write, visibility along the whole path)

> Summary: With no specifier, a member is internal (visible only inside the same module), and using it from outside is an error ("Invalid access", 3593 with the v44.10 type checker). `var<private> X<public>` makes a field that outsiders can read but not write. To use something from outside, every module along the path must be visible, not just the member. Refer to this when deciding what to make public.
> Applies to: UEFN v43.00

Pages per specifier: [public](../../verse-language/public.md) / [internal](../../verse-language/internal.md) / [protected](../../verse-language/protected.md) / [private](../../verse-language/private.md) / [scoped](../../verse-language/scoped.md)

## Problem / Background
- Forgetting `<public>` shows up as an error on the using side, so the cause is hard to spot.
- Even if a member is public, it cannot be used from outside when the module containing it is internal.
- A public `var` can be freely overwritten from outside, breaking invariants.

## Solution

### 1. The default is internal
This includes class members: no specifier means internal (not private). The exceptions are struct fields and enum values, which are usable wherever the struct or enum is visible. Mark anything used from other modules with `<public>` explicitly. Using an unmarked (internal) member from outside gives 3593, "Invalid access of internal data", with the v44.10 type checker. Using a class's `<private>` / `<protected>` members from outside also gives "Invalid access of private / protected data" (3593).

### 2. Separate reading from writing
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
Keep the write scope no wider than the read scope. A wider one such as `var<public> X<internal>` type-checks, but code that cannot read the field cannot write it either (3593). Make public mutable state take this shape by default. Examples of `var<protected> X<public>` / `var<internal> X<public>` also appear in the v43.00 digest of the standard API.

### 3. Every step of the path must be visible
To use `Game.Systems.MaxPlayers` from outside, the `Systems` module also needs `<public>`. When declaring an asset-folder module as public (see section 4 of [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)), put `<public>` on every level from parent to child.

### 4. Where specifiers can be used
- `<protected>` / `<private>` go on members of a class / interface. Putting them on a module-scope definition is an error. The constructor of a class can be protected, though: `c := class<protected>:`.
- A type alias can take `<public>`, `<internal>` and `<scoped{...}>` (not `<protected>` or `<private>`). You cannot make a public alias of an internal type.
- To expose something to specific modules only, write `<scoped{M1, M2}>`. With the v44.10 type checker this works for your own modules, and touching it from a module that is not listed gives 3593.

### 5. Start with a narrow scope
Visibility can be widened but not narrowed (public to private breaks compatibility). Start with internal, and make things public once the API has settled (see [Compatibility rules after publishing](PublishCompatibilityRules.md)).

### 6. `class<unique><internal>` makes only the constructor internal
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The library-side module
tasks<public> := module:
    # The type is visible from outside (usable as a return, parameter or field type), but task_runner{} cannot be created from outside
    task_runner<public> := class<unique><internal>:
        Owner<public>:entity          # a field with no default cannot be narrower than the constructor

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
- **A field with no default cannot be narrower than the constructor** (3593, "Data member … less accessible than the constructor"), because the creator could not supply it. `X<private>:int` in a `class<internal>` gives this error; `X<private>:int = 0` passes.
- Only the read scope is compared. `var<private> X<public>:int` passes even with no default: the creator supplies the first value with `task_runner{X := 1}`, and only the class can change it later.
- `<internal>` members are **also visible from submodules (subfolders) of the same module**. Helper functions and events used only inside the module can stay `<internal>`; there is no need to make them `<public>` for the submodules.

## Anti-patterns
- Making a field `var X<public>` when outsiders only need to read it.
- Putting `<public>` on members inside a module but forgetting it on the module itself.
- Making a field with no default narrower than the class constructor (such as making a field of a `class<internal>` `<private>`; 3593).

## Related
- [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)
- [Compatibility rules after publishing](PublishCompatibilityRules.md)
- [Compile error numbers and workarounds](CompileErrorCodes.md)
