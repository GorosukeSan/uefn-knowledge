# Class initialization (field initializers, block, archetypes, constructors)

> Summary: Field initializers (default values) cannot call functions, except the standard `MakeProxyListenable` (3582). Put values that need computation in `block:` or a `<constructor>` function. The v43.00 feature "an initializer can reference a previously declared `<final>` field" is a separate rule from the ban on function calls; function calls were not unblocked. Refer to this when writing initial values for class fields or code that depends on initialization order.
> Applies to: UEFN v43.00 | Confidence: Official docs (section 8 is Partially verified, section 9 is Build-verified; each item carries its own marker)

## Problem / Background
- `var Data:foo = MakeFoo()` gives 3582 ("divergent calls cannot define data-members") whatever MakeFoo's effects are. It is the same for a pure `<computes>` function (official docs; the reason is that "a call that cannot be proven to terminate cannot define a data member").
- Inside an archetype (`x{...}`) you cannot `set`; each field is initialized exactly once with `:=`.
- The execution order of `block:` in an inherited class is reversed depending on the runtime environment.
- The v43.00 release notes say "a field initializer can reference a previously declared, non-`@editable` `<final>` field", which is easy to confuse with the 3582 rule above.

## Solution

### 1. What can be written in an initializer (official docs)
| Allowed | Not allowed |
|---|---|
| Literals, archetype construction (`foo{}`, `array{}`, `map{}`, `false`) | Calling functions or methods (3582; not allowed whatever the effects; except the standard `MakeProxyListenable`) |
| (v43 and later) referencing a previously declared, non-`@editable` `<final>` field | Fields of the supertype, referencing itself (still not allowed in v43) |
| Calling the standard `MakeProxyListenable` (Unverified: not checked whether other standard functions behave the same) | Calling your own functions |
| Built-in operators (`+` `*` on int, float and so on) | Operators defined on your own types (`operator'+'` and so on; treated as function calls, 3582) |
| | `set` (including inside archetypes) |

### 2. "Cannot call functions" and "v43 `<final>` field reference" are separate rules
| | Ban on function calls (3582) | v43.00 `<final>` field reference |
|---|---|---|
| What it restricts | **Function calls** inside an initializer | **Reading another field** of the same instance inside an initializer |
| Reason | Termination cannot be proven (official docs) | To avoid reading fields whose value is not fixed at initialization time (Unverified; inference) |
| What is allowed | Only the standard `MakeProxyListenable` (other standard functions are Unverified) | Only fields that meet the three conditions: declared earlier, `<final>`, non-`@editable` |

- A `<final>` field cannot be overridden in an archetype (`foo{X := 1}`) and requires a default value (official docs). So its value is fixed at declaration. A non-`<final>` field can be overwritten at construction, an `@editable` field receives the editor value later, and a supertype field can be overridden by a subclass. The v43 condition can be read as excluding these three (Unverified; inference).
- Write code on the assumption that the only things you can call in an initializer are standard `<converges>` functions (such as `MakeProxyListenable`) (Unverified; the official wording of 3582 is "divergent calls", i.e. calls that may not terminate). `<converges>` cannot be put on your own functions (official docs), so **passing a referenced value to your own function is still 3582 in v43 and later**. You can pass it to `MakeProxyListenable` (other standard `<converges>` functions are Unverified) (-> step 3 of [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)).
- Operators (Official docs; not checked with a UEFN build): built-in operators (`+` `*` on int, float and so on) can be used in an initializer. Operators you define on your own types (`operator'+'` and so on; see [OverloadRules](OverloadRules.md)) count as function calls and give 3582. Operators of standard API types (such as vector3) may give 3582 too (Unverified).
```verse
# fragment
grid := class:
    Columns<final>:int = 8
    Rows<final>:int = 4
    Cells:int = Columns * Rows          # Allowed from v43 (built-in operator; Unverified in a UEFN build)
    # Area:int = Multiply(Columns, Rows) # function call not allowed (3582)
```
- Values obtained at runtime (such as `GetComponent[...]`) still cannot be obtained in an initializer in v43 and later. A dummy initialization plus `set` in `block:` / `OnBegin` is still needed (-> step 5 of [OutcomeTypes](OutcomeTypes.md)).

### 3. Put values that need computation in `block:` (official docs)
```verse
using { /Verse.org/Simulation }

# A class holding the experience needed per level. The using side looks values up with NeededFor
level_table<public> := class:
    MaxLevel<public>:int = 10
    var Table:[]int = array{}          # keep the initializer cheap (functions cannot be called)

    # A block runs on every creation. Set values that need computation here
    block:
        set Table = BuildTable()

    # Make functions called from a block <transacts>
    BuildTable<public>()<transacts>:[]int =
        for (Level := 1..MaxLevel):
            Level * 100

    # Fails when out of range. The caller looks it up in a failure context
    NeededFor<public>(Level:int)<decides><transacts>:int =
        Table[Level - 1]

# The using class
level_display<public> := class:
    Table<public>:level_table = level_table{}

    Show<public>(Level:int):void =
        Needed := Table.NeededFor[Level] or 0
        Print("{Needed} to the next level")
```
(type-checked, v44.00)
- Inside a block you can write neither failable expressions nor `<suspends>` calls (`defer` is allowed). `return` is not allowed either.
- Make functions called from a block `<transacts>`. Without a specifier they are treated as no_rollback and give an error (-> step 6 of [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)).
- Only a class can have a block (not an interface, struct or module).
- A block cannot exceed the effects declared on the class. Writing `set` in the block of a `class<computes>` is an error. To set state, make the class unspecified or `<transacts>`.
- With inheritance, the Verse VM runs the subclass block first and the Blueprint VM runs the superclass block first. **Do not write code that depends on the execution order of blocks.**
- A block runs every time an instance is created and takes part in the same transaction as the creation. If the place where you create it is a failure context, the block's side effects can also be rolled back. If you put no_rollback processing in a block, the class can no longer be created in a failure context (Unverified; inferred from the effect rules).
- Avoid mutual dependencies between default values.

### 4. You cannot `set` inside an archetype. Use `let:` for shared intermediate values
Each archetype field is assigned exactly once with `:=`. When several fields use the same computed result, put a `let:` clause inside the archetype (only declarations can be written there).

### 5. Validated creation with a `<constructor>` function (official docs)
```verse
using { /Verse.org/Simulation }

# A ticket holding a seat number
ticket<public> := class:
    Seat<public>:int

# A constructor that validates while creating (placed directly in a module)
MakeTicket<public><constructor>(Seat:int)<transacts><decides> := ticket:
    Seat := block:
        Seat >= 1                        # if validation fails, the creation itself fails
        Seat

# A reception class. Call Issue from the code handling an application
ticket_office<public> := class:
    var Issued:[]ticket = array{}

    Issue<public>(Seat:int):void =
        # Call it without <constructor>, in a failure context
        if (T := MakeTicket[Seat]):
            set Issued += array{T}
            Print("issued seat {T.Seat}")
        else:
            Print("invalid seat number")
```
(type-checked, v44.00)
- It can fail (`<decides>`), can be overloaded, and cannot take `<suspends>`.
- A subclass constructor initializes its own fields first and delegates to the parent constructor last.
- **Fields written before delegating to another constructor of the same class remain.** Even if the delegate writes the same field, the value written first wins. Verified (v43.00). This differs from the official docs' "initialization before delegation is ignored", but treat actual behaviour as the reference. The build also passes.
```verse
# fragment
probe_data := class:
    A:int = 0
    B:int = 0
MakeP<constructor>(X:int) := probe_data:
    A := X
    B := X
MakeQ<constructor>(X:int) := probe_data:
    B := 99                              # write before delegating
    MakeP<constructor>(X)
# Result of MakeQ(1): A = 1, B = 99 (B is not overwritten by the delegate's 1)
```
- So the save-data pattern of "delegate to a copy constructor while overwriting only some fields" (-> step 2 of [SaveDataPatterns](SaveDataPatterns.md)) can be used as is.
- This also works with the standard clone constructors. v43's `CloneCameraLens` / `CloneCameraBody` / `CloneCameraState` (copies of camera values) give a copy with the same values as the original when called as is. Writing only the fields you want to change before the delegation produced a copy that differs only there (Verified (v43.00). In the example below only the focal length is 85mm and the rest, such as the aperture, keep the original values). For camera usage see `../03_UI_Presentation`.
```verse
# fragment
MakeTeleLens<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0       # what is written before delegation remains
    CloneCameraLens<constructor>(Src)
```

### 6. Effects put on a class or interface are the "effects of creation" (official docs)
- A specification such as `class<computes>` / `struct<transacts>` states the effects allowed at creation time.
- `class<decides>` / `class<suspends>` is 3512. `<converges>` on a parametric class is 3565. For creation that can fail, write a `<constructor>` function as `<transacts><decides>`.
- A class that inherits `interface<transacts>` needs at least `<transacts>` (`class<computes>(that_interface)` is an error).

### 7. `<concrete>` requires a default value for every field (official docs)
When you inherit a field without a default value from an interface, you must write the value as well, such as `Field<override>:int = 0`, otherwise 3519. The same applies to var and function-typed fields. A subclass of a concrete class need not be concrete.

### 8. In a component's `OnBeginSimulation` / `OnSimulate`, fetch only "your own entity and its descendants" (Partially verified. A convention adopted in practice)
- Processing that fetches from other entities, such as `Find`-style calls, the parent, `Playspace` and device references, waits until after the round has started (start event), when everyone's initialization is finished. Hold what you fetched from elsewhere as an `option` of "already fetched?", check it before use, and re-fetch or leave a log if not yet.
- Put the pre-check tooling first as shared parts: a function that waits until the dependency component is found while logging, and a function that records failures in an "initialization failures" list. Reading that list prevents silent stalls, and in an end-to-end test 0 entries can be the pass criterion.
- The transform of an entity that joins the scene later (for example right after spawning a prefab) is the origin. For nearby searches and position-dependent initialization, retry and delay until it is found.

### 9. When you add a Verse field to UMG, give an initial value where it is constructed (3600) (Build-verified)
- Adding a color- or material-typed field to a widget gives 3600 where the widget is created, because there is no initial value. Initialize it in the function that constructs it. If you make the icon a texture parameter of a material, the circular cut-out can also be done on the material side.

## Anti-patterns
- Trying to build a default value with a helper function, getting 3582, and trying to fix it by swapping effect specifiers (effects do not solve it).
- Reading the v43 `<final>` field reference as "anything can now be computed in an initializer".
- Writing initialization that depends on the execution order of parent and child class blocks.

## Related
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [OutcomeTypes.md](OutcomeTypes.md)
- [SaveDataPatterns.md](SaveDataPatterns.md)
- [ClassAndTypeDesign.md](ClassAndTypeDesign.md)
