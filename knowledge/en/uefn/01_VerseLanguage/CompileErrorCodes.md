# Compile error numbers and workarounds (quick reference)

> Summary: A list of the error and warning numbers that appear in UEFN Verse builds, with their meaning, typical causes and fixes. Search by error number (3502, 3506, 3512, 3532, 3588, 3593 and so on). Details are in the individual topic pages.
> Applies to: UEFN v44.10 (`<predicts>` under 3512 and `timeline_element_point` under 3600; the rest v43.00 to v44.00) | Confidence: Build-verified (v43.00 to v44.10)

## Problem / Background
- This table centers on numbers whose meaning was confirmed by a build or the official docs. Entries marked `Partially verified` / `Unverified` individually rest only on an external type checker (or on inference). For any other number, search for the text of the error message.
- Many errors are hard to diagnose from the message alone. Name clashes (3532 / 3588) and internal modules (3593) in particular come from project structure and cannot be seen by reading the code.

## Solution

### 0. Display format and syntax errors

- The display is `file(line,col,line,col): Verse compile error V3510: <message>`, with a `V` before the number.
- **While a syntax error remains, other errors are not reported**, so fix syntax errors (such as 3100) first. Verified (v43.00): the first build showed only one syntax error, and fixing it and rebuilding revealed other errors. Do not conclude "there is only one error" from the first result.

### 1. Commonly encountered ones
| Number | Typical cause | Fix | Details |
|---|---|---|---|
| 3005 (invalid module name) | A Verse folder name started with a digit (`invalid module name '01_…'`. Verified (v43.00)) | Start folder names with a letter (`Z01_…`) | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3502** (unimplemented language feature) | A catch-all for "grammatically possible but not supported yet". It has more than one cause: (a) the X in a module-scope `weak_map(player, X)` is not persistable (b) a `var` of a simple type at module scope (c) defining an enum inside a function (d) defining a class inside a class or a function (e) exceeding the persistent var limit: `Only 6 persistent 'var's allowed` (6 across the whole project), or 4 or more persistent weak_maps of non-class values (Build-verified (v43.00)) (f) a field initializer references a field declared later (`The referenced field … must be declared before`; when `XxxEvent:listenable(t) = MakeProxyListenable(XxxEventInternal)` is written before Internal. Confirmed with an external type checker) | The basic fix is **changing where it is placed (module / class / inside a function)**. For (a) use `weak_map(session, [player]X)`; for (e) gather the save data into a persistable class; for (f) declare the referenced field first | [WeakMapScopes](WeakMapScopes.md), [ControlFlowPitfalls](ControlFlowPitfalls.md), [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3506** | (0) an API removed in v44.00 (`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`, `fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`, `weighted_loot_pool.Options` and others; they become Unknown identifier / Unknown member. Build-verified (v44.00); see [VersionMigration](VersionMigration.md)) (a) used a new API marked `@available` in a project uploaded with an earlier version (see the note below) (b) `player.IsValid` (does not exist; use `IsActive[]`) (c) used an X bound in `if (X := ...)` outside the success branch (d) wrote `Length` on a `generator(...)` (generator has none) (e) a WBP's Verse field disappeared from the generated class after reopening the project (`Unknown member ... in <WBP>_entity`. Verified (v43.00)) | (a) re-upload with the latest UEFN (b) `Player.IsActive[]` (c) use it inside the success branch (d) count inside a for (e) editor operations did not bring it back; bake the text into the WBP (see [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)) | [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md), [SaveDataPatterns](SaveDataPatterns.md), [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md) |
| **3509** | A generic function took two type arguments, a "tag type" and a "concrete device type", and the inferred result was an incompatible type | Do the cast to the concrete type on the caller side | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3512** | Called a no_rollback / suspends function in an if condition, in `<transacts>`, or in `option{}`. Called a `<localizes>` with arguments inside `<transacts>`. Wrote a division such as `0/1` (a division that can fail) as a rational argument. Wrote int `/` int outside a failure context (int division is a failable expression). Wrote `array{ some_struct{...} }` in a module-level constant (Build-verified (v43.00)). In a `<predicts>` function, writing an ordinary `var` outside `dictate:` ("data access has the 'dictates' effect"), or calling a non-`<predicts>` function outside `dictate:` ("calls a function … that has the 'transacts' effect") (Build-verified (v44.10)) | Receive the result into a local and then test. Move the construction outside the failure context. Pass the integer `0` directly to a rational argument. Do int division inside something like `if (Q := A / B)`. Build the struct array inside a function and return it, and call that function outside a for clause or failure context. With `<predicts>`, move writes to ordinary `var`s into `dictate:` and call only `<predicts>` functions outside it (see section 9 of [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)) | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |
| **3532** (a clash of **definitions**) | A name you newly define (an enumerator such as `Round`) collides with another definition in scope (the standard function `Round()`). A variable, class or field named `Log` also collides with the `Log` function in `/Verse.org/Verse` (appears together with 3588. Build-verified (v43.00)) | Rename the definition (`RoundNumber`) | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3588** (an ambiguous **reference**) | Several candidates exist where a name is used. A field or local name is the same as an asset module name (`Animations`, `Character`, `UI`) or a class field. A System folder of the same name exists under another parent folder (for example a test `_Test/FooSystem/`), giving two candidates for `using { FooSystem }` (Partially verified: checked only with an external type checker). **In a file that references your own `UI` module (folder) and also has `using { /Verse.org/SceneGraph }`**, it collides with the `UI` module added to SceneGraph in v44.00 (with `using { UI.Sub }` or `UI.Sub.X` alike. Build-verified (v44.00); it did not collide up to v43.12) | At the use site, fully qualify as `(/Fortnite.com/Input:)Character.X`, or rename. Give test folders a different name such as `FooSystemTest`. For the `UI` clash, write from the parent module (`using { Parent.UI.Sub }`) or use a relative path from your own project's modules (do not write paths that contain an account name). This clash does not appear in a standalone type checker (empty modules are not in the digest) | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3593** | (a) up to v42: referenced an asset in another folder (UMG, VFX, Geometry, Texture) from Verse (internal module; Partially verified; Unverified for v43 and later as of v44.00) (b) called an `<epic_internal>` API. Example: `task.Cancel` on a spawned task (Build-verified (v43.00)). Writing an `<epic_internal>` attribute class such as `@export_metadata` is the same, with the message "Invalid access of epic_internal class" (Build-verified (v43.00)) (c) made a field of a `class<internal>` `<private>` ("Data member … less accessible than the constructor". Partially verified: checked only with an external type checker) (d) used an asset's generated class (MI, mesh) in the parameter or return of a `<public>` function (generated classes are `<scoped>` to the project so cannot be public. Partially verified: checked only with an external type checker. Making it `<internal>` built successfully) (e) used a class's `<private>` / `<protected>` member from outside ("Invalid access of private / protected data". Build-verified (v44.10)) | (a) without moving the asset, declare `Folder<public> := module:` in a public module file (see [DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)) (b) cannot be used; stop a task by racing it with a stop event (c) make the field's visibility at least the constructor's (such as `var<internal> X<public>`) (d) make that function `<internal>`. Holding it in a private field of a public type is fine (e) review the visibility | [NameResolutionAndModules](NameResolutionAndModules.md), [EventAndTaskSemantics](EventAndTaskSemantics.md), [AccessSpecifiers](AccessSpecifiers.md) |
| **3680** (component inheritance) | The base of a component derivation lacks `<final_super>`. A class that inherits component directly needs `<final_super>` (Build-verified (v43.00)) | Make the base `class<final_super>(component)`. Its derived classes may or may not have it | [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| **3582** | A field initializer (default value) calls a function ("divergent calls cannot define data-members"). The same applies to `<computes>` functions (Official docs). Exception: the standard `MakeProxyListenable` can be written in an initializer (other standard functions are Unverified; see step 2 of ClassInitialization) | Set the value in `block:` or a `<constructor>` | [ClassInitialization](ClassInitialization.md) |
| **3600** | In an archetype `X{}`, a field with no default was not passed (such as a WBP Verse field with no default). Creating a `timeline_element_point` without `Time` gives "Object archetype must initialize data member `Time`" (Build-verified (v44.10); see [TimerAndPlayable](TimerAndPlayable.md)) | Give the field a default or pass it at construction | [ClassInitialization](ClassInitialization.md) |
| **3604** | The attribute itself is valid but cannot be used there. Example: `castable_subtype(...)` on `@editable` | Use `concrete_subtype(...)` | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3662** | Put a non-persistable type such as `entity` / `concrete_subtype(entity)` in a `<persistable>` class | Save with something like a string ID and look it up in a table on restore | [SaveDataPatterns](SaveDataPatterns.md) |
| Linker task graph cycle (a link-stage error; no number) | Wrote a constant from the same module in a persistable default | Make the default a literal | [SaveDataPatterns](SaveDataPatterns.md) |
| Compile error from same-named .verse | There are .verse files with the same basename even in different folders | Make them unique across the whole project (matched ignoring case) | [NameResolutionAndModules](NameResolutionAndModules.md) |
| Double definition of a same-named function | A function with the same signature in another file (for example `ToMessage`) | One in a common module, or hide it with `<internal>` | [NameResolutionAndModules](NameResolutionAndModules.md) |
| 9002 (cannot complete runtime linking) | Names of `<suspends>` functions differ only in the trailing digit (`Case_0` and `Case_1`). It appeared with `Found existing type 'task_…' that is already being created`. Type checking does not find it; it appears in the editor build (Partially verified (v44.00 build)) | End the names with letters | — |
| `<suspends><decides>` not allowed (3656) | Tried to wait and then return success or failure. Writing `Await` in an if condition is 3512 | Return `logic` / `?T` / `result`. Receive the Await result into a local and then test | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |
| A failable expression inside `do:` | Wrote an expression that can fail in `do:` | Move it to a for generator clause or an if | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |

- Telling 3532 and 3588 apart: 3532 is about the **defining side** (a name you newly wrote collides); 3588 is about the **using side** (a reference does not resolve to one thing). The fix for both is renaming or full qualification.
- Once the first syntax error (3100) appears, other errors can be hidden (the first build showed only one 3100. Verified (v43.00)). Fixing the syntax error and rebuilding reveals the rest, so **split the files and rebuild**, and do not assume one build result caught every error.
- Note on 3506 (a): in the v43.00 digest, `event(t)` inherits `listenable(t)` and has `Subscribe(...)<transacts>:cancelable` (`@available{MinUploadedAtFNVersion := 4300}`). On an island uploaded with v43 or later it does not become 3506. That Subscribe on `event(int)` / `event()` and assignment to `listenable(int)` build is Build-verified (v43.00). Up to v42, writing `Subscribe` on your own `event(t)` gave 3506 (Unknown member).
- Code that uses the v42 Progression API (`progress_quest_objective`, `JoinQuest`) becomes a compile error of 3506 / 3600 / 3509 in v43.00 (Build-verified (v43.00); see [VersionMigration](VersionMigration.md)).
- For the vector2 operations that become 3518 in v44.00 when both UI and SpatialMath are used, see section 2 below (they did not up to v43.12).

### 2. Type and call errors
Only numbers confirmed by a build or the official docs are listed.

| Number | Meaning | Typical cause and fix |
|---|---|---|
| 3511 | Wrong use of the failure brackets | A `<decides>` function is `F[]`, a normal function is `F()` (Official docs) |
| 3514 | Used the reserved word `first` as a definition name. The one-line form `first (C : Candidates): C` is read as a function definition, and 3502 / 3547 / 3598 appear with it (same inside `option{}`, in an `if` binding, and with a filter. Build-verified (v43.00)). Operator names that cannot be defined (`operator'<'`, `operator'+='`, `operator'and'`, `prefix'+'`, `operator'^'` and so on; only binary `+` `-` `*` `/` and `prefix'-'` can be defined) also give 3514 (Official docs) | `first` is a reserved word, so as of v44.00 do not use it as the name of your own function or variable. When you write an expression with this name, use block form (`C` on the next line). Use a named function instead of an operator (see [OverloadRules](OverloadRules.md)) |
| 3518 | Ambiguous overload | State argument types explicitly (`0.0` and `0`), qualify as `X.(base:)F()`. In v44.00, if one file uses both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath`, the vector2 / vector2i `Distance`, `Lerp`, `DotProduct`, `ToString` and so on, and the operators `+` `-` `*` `/` and unary `-`, become 3518 (Build-verified (v44.00)). Remove one of the usings (vector2 works with UI alone), or qualify as `(/UnrealEngine.com/Temporary/UI:)Distance(A, B)`. See section 8 of [SpatialMathTypes](SpatialMathTypes.md) |

### 3. Control-flow and concurrency errors
| Number | Meaning | Fix |
|---|---|---|
| 3534 | Nested a return inside a return. It also appears when **the last expression of a function is a `race` and a branch has a `return`** (Build-verified (v43.00)) | Receive the race value in a variable first and then return it. Do not write return in a branch |
| 3556 | `return` / `break` inside `branch` (`return and break are disallowed in branch`. Build-verified (v43.00)) | Communicate outward with a flag or result value |
| 3581 | `break` can only be used inside a `loop` (`break is not in a breakable context`). **A break written in a race branch inside a loop is also 3581** (a concurrent-expression branch is treated as outside the loop. Build-verified (v43.00)) | Substitute failure or a flag for leaving a for early. Take the concurrent expression's result and break outside |
| 3538 (Official docs) | A sync with only one branch that can suspend; spawning a `<decides>` function directly | Write them in sequence / wrap in suspends |
| 3552 (Official docs) | Wrote rush / branch directly in a loop / for body | Extract into a suspends function |

A `return` written directly in a race / rush / sync branch compiles in the v43.00 build (see section 7 of [ConcurrencyRules](ConcurrencyRules.md)).

### 4. Access specifier errors
Section numbers are not renumbered, to keep references from other pages valid (section 6 is absent). Class, persistence and module errors such as 3680 / 3662 are in section 1.

| Number | Meaning | Fix |
|---|---|---|
| 3594 (Partially verified) | Used `protected` / `private` outside a class (also `<protected>` on a type alias). Put `<internal>` on a struct field (checked only with an external type checker; not confirmed in a UEFN build) | At module level use `<public>` or `<internal>`. Specify nothing on struct fields (make the struct type itself `<internal>`) |

### 5. Warnings (2000s)
| Number | Meaning | Action |
|---|---|---|
| 2000 | Unreachable code (seen for an expression after a `return` in a sync branch. Build-verified (v43.00)) | Delete what follows `return` / `break` / `Sleep(Inf)` |
| **2011** | The meaning of failure in `set X = failable expression` will change in the future (a failable expression inside `set` is deprecated in language Version 1: Official docs. That it is number 2011 is Unverified) | Receive the failable expression into a local first, then `set` |
| **2304** | You are using an experimental feature. The release notes (v44.00) say you cannot publish a project that uses it. However, in v43.00, using `timer` / `health_adjustment_modifier_stack` / `camera_lens` (all `@experimental`) did not give 2304 in BuildAll (Verified (v43.00)). Even with 0 warnings you may be using something experimental | In production code check `@experimental` in the digest and use a non-experimental alternative (see section 8 of [ApiBehaviorGotchas](ApiBehaviorGotchas.md)) |

```verse
# fragment
# Avoiding 2011: receive the failable expression outside the set
if (Value := Scores[Index]):
    set Score = Value
```

### 7. Error numbers listed in the official docs (Book of Verse)
| Number / symptom | Cause | Fix | Details |
|---|---|---|---|
| **3502** | A `var` of a simple type at module scope, defining an enum inside a function, defining a class inside a class (the same "unimplemented" catch-all as 3502 in section 1) | Make it a weak_map / move it to module scope | [WeakMapScopes](WeakMapScopes.md), [ControlFlowPitfalls](ControlFlowPitfalls.md), [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3506** | Used a name bound inside `not`, forgot `<public>` (internal becomes "not found"; disputed: the v44.10 type checker reports 3593 "Invalid access of internal data", see [AccessSpecifiers](AccessSpecifiers.md)), wrote a nested module's using before its parent, sent Signal to a value received as `awaitable` | Join bindings with commas / `<public>` / using order | [ControlFlowPitfalls](ControlFlowPitfalls.md), [AccessSpecifiers](AccessSpecifiers.md), [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3509** | Assigned a function with more effects to a function type with fewer, a where-clause constraint looser than the class's. Defining only `+` on your own type and writing `set X += Y`, defining an operator as a class method or extension method and writing `A + B`, or using another module's `<internal>` operator | Match the type constraints and effects. Write `set X = X + Y`, and define operators as `<public>` functions directly in a module | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md), [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3511** | Called a `<decides>` function with `()`, spawned a `<decides>` function directly | `[]` in a failure context / wrap in suspends | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md), [ConcurrencyRules](ConcurrencyRules.md) |
| **3514** (operator names) | Defined an operator name that cannot be defined (comparison, compound assignment, `and` / `or` / `not`, prefix `+`, custom symbols) | Use a named function | [OverloadRules](OverloadRules.md) |
| **3637** | Called a reserved operator name by name (such as `operator'<'(1, 2)`) | Use operator notation | [OverloadRules](OverloadRules.md) |
| **3582** (operators) | Used your own operator in a field initializer (treated as a function call) | Set it in `block:` | Section 2 of [ClassInitialization](ClassInitialization.md) |
| **3512** | A suspends function in a failure context, `class<decides>` / `class<suspends>`, Sleep inside defer, a non-exhaustive case, `set` in a live guard | Receive then test / `<constructor>` / spawn / `_` or `<decides>` | [ConcurrencyRules](ConcurrencyRules.md), [ClassInitialization](ClassInitialization.md), [DeferCleanup](DeferCleanup.md), [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3532** | Shadowing (a "definition clash"). A definition with the same name as a name brought in by using is also 3532, and referencing that name without qualification gives 3588 (both can appear together). Defining an operator with the same types as a built-in one (`operator'+'(A:int, B:int)`) | Rename / qualify. Operators of built-in types cannot be redefined | [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3547** | Omitted the type in a module data definition | `Limit:int = 100` | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3560** | An expression at module scope | Make it definitions only | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3565** | `<converges>` on a parametric class | Do not add it | [ClassInitialization](ClassInitialization.md) |
| **3587** | Wrong case in a module path | Use the correct spelling | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3606** | Defined an enum inside an expression | Define at module / class level | [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3616** | A duplicate case, a case after `_` | Delete it or use `@ignore_unreachable` | [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3669** | Wrote using as an expression inside a function | Move to top level (using of a local value is allowed) | [NameResolutionAndModules](NameResolutionAndModules.md) |
| "No overload of operator'?'" | The race result type widened to `comparable` | State the return type as `?t` | [ConcurrencyRules](ConcurrencyRules.md) |
| "is not a macro" (3545) | `T{}` on a type received as an argument. The type checker does not report it; the editor build does | Hold the type as a class field | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| "Expected a `true` type but got an incompatible `true` type" | Passed the type name `void` to a `void` argument | Pass the value `false` | [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md) |
| "Cannot find the override target" plus "name clash" | Widened effects or return in an override | Use the same signature as the parent | [InheritanceAndOverride](InheritanceAndOverride.md) |
| no_rollback errors such as 3512 (inside a block) | Called a function with no specifier from a class block | Make the called function `<transacts>` | [ClassInitialization](ClassInitialization.md) |

### 8. Patterns that pass an external (standalone) checker but fail only in UEFN's BuildAll (Build-verified (v43.00 to v43.12))
- The only real authority is UEFN's BuildAll. Treat an external checker's OK as a rough indication of passing.
- (a) Calling a `<suspends>` function in an `if (...)` condition or inside `option{}` -> call it first, receive it in a variable, and then use that in the if / option.
- (b) A missing `using { <Module> }` (in files that use your own System).
- (c) A shared function that takes a function as an argument and passes it to `Subscribe` -> 3502. Write it directly at the call site. Even a shared generic part that nobody uses (such as a table class that takes a function) may give 3502 only when you first start using it. Check with a minimal build before using it.
- (d) An undefined constant.
- (e) Adding a Verse field (a color, a material type and so on) to UMG gives 3600 because the place that creates the widget has no initial value. Initialize it where it is constructed.
- (f) Sending `Signal` to `event(tuple(int))` -> 3509 or a syntax error (see [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)).
- (g) Calling `(super:)` from another function -> 3612 (see [InheritanceAndOverride](InheritanceAndOverride.md)).
- (h) (Only this item is about the external checker's behavior, not a build check. Partially verified) When the project path contains non-ASCII characters such as Japanese, the external checker reads not one `.verse` and returns OK. Read OK next to the "number of files read". Copy to an alphanumeric path and run it there.
- The build stops at the first group of errors, so fix places of the same shape ahead of time. When MCP will not connect, you can get every diagnostic from the `VerseBuild: Error` lines in the editor log.
- The 3588 with the v44.00 `UI` module and the 3518 for vector2 are also not detected by an external checker (it only reads the digest). After raising the version, always build every file with BuildAll.

### Things that build but do not work (no error)
- Rollback of side effects in a failure context -> [FailableRollback](FailableRollback.md)
- Statements after `Sleep(Inf)` are unreachable (write the log before the wait; warning 2000 may appear)
- Touching a weak_map keyed by a player who has left -> runtime error -> [SaveDataPatterns](SaveDataPatterns.md)
- (Official docs) `=` between values of different types (int and float, an option and its contents, different enum types) always fails -> [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- A Signal on an event with no waiters vanishes (it is not queued). One Signal wakes everyone who has Awaited so far (declared in the v43 digest; Verified (v43.00)) -> [EventAndTaskSemantics](EventAndTaskSemantics.md)
- (Official docs) If `{Name}` in `<localizes>` differs from the parameter name, it is not substituted and appears as is -> [LocalizedMessages](LocalizedMessages.md)
- (Official docs) A defer inside a failure context that fails and rolls back does not run -> [DeferCleanup](DeferCleanup.md)
- `Err()` halts the Verse runtime (as described in the v43 digest) -> [OutcomeTypes](OutcomeTypes.md)
- (Official docs) `Round` rounds to even, and a string's `Length` is the byte count -> [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- If different widgets have UI event names that differ only in case, the Verse event of one of them stops arriving (probably because names are case-insensitive and unify to the spelling registered first) -> [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- A side that `Await`s an event waits forever through exit paths other than closing (interruption, leaving, forced movement) -> [EventAndTaskSemantics](EventAndTaskSemantics.md)

### Sample: writing the error-prone spots so that they build

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

score_board_component<public> := class<final_super>(component):
    @editable
    Points<public>:[]int = array{3, 5, 8}

    var Total<private>:int = 0
    var Lookup<private>:[string]int = map{}

    # 3582: a default that needs a call goes in a block
    block:
        set Lookup = MakeLookup()

    MakeLookup<private>()<transacts>:[string]int =
        map{"first" => 0}

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        # 3512: call the suspends function first, then test the result in if
        Ready := AwaitReady()
        if (Ready?):
            AddAt(0)

    AwaitReady<private>()<suspends>:logic =
        Sleep(0.5)
        true

    AddAt<private>(Index:int):void =
        # 2011: receive the failable expression outside set
        if (Value := Points[Index]):
            set Total = Total + Value
        # 3511: call a decides function with square brackets
        if (IsHighScore[]):
            Print("high score")

    IsHighScore<private>()<decides><transacts>:void =
        Total >= 5
```
(type-checked, v44.10)

This component puts the fixed forms of 3582, 3512, 2011 and 3511 from the tables in one place. When you hit one of those numbers, compare your code with the same spot here. It is type-checked only and has not been run in UEFN.

## Anti-patterns
- Changing types and specifiers at random without looking at the error number. 3512 is often about the call position, and 3532 / 3588 / 3593 are often about the project's namespace.
- Reading 3502 as "wrong type" and keeping on tweaking types (it is often a placement problem).
- Leaving warnings 2011 / 2304 alone (they may become errors, or block publishing).

## Related
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [AccessSpecifiers](AccessSpecifiers.md)
- [VersionMigration](VersionMigration.md)
