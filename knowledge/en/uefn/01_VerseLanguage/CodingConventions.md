# Verse coding conventions (checklist)

> Summary: A list of conventions for reviews and for checking AI-generated code. The basis is the official documentation (the Verse book) first, and where it is silent, the widely used way of writing. Covers expression style, specifier order, `<final_super>` (3680), must-check items and design style.
> Applies to: UEFN v43.00 | Confidence: Partially verified (only the "Official naming and format" and "Material to give an AI" sections are based on the official docs; the rest are conventions)

## Problem / Background
When style varies a lot (how logic is produced, specifier order, using order, omitted access specifiers), real bugs such as rollbacks and double subscriptions get overlooked in review.

## Solution

### Expression style
- Turn a failable expression into a logic with `logic{expr}`. Do not use `if (expr) then true else false`.
- Test a logic with `X?` / `not X?`. Do not use `X = false` / `X = true`.
- Inequality is `X <> Y`.
- The default for a failable expression is `or` (`Floor[...] or 0`).
- Writing an indented archetype directly as a function argument (the form where you break the line after `Call(my_type:` and list the fields) caused a build error. Build it into a local variable first, then pass it (Build-verified (v43.10)). Bulk conversion with regular expressions tends to corrupt files, so fix these by hand.

### Specifiers and access
- The effect-specifier order is `<decides><transacts>` (a convention following the widely used style). Order does not change the meaning, and the standard API in the v43 digest is written in the order `<transacts><decides>` (for example `interactable_component.Start`). There is no need to reorder declarations copied from the digest.
- Mark public members `<public>` explicitly. Use `<internal>` for helpers inside a system, `<protected>` for hooks for derived classes, and `<private>` for state.
- Components use `<final_super>` (direct inheritance from component). A base class is `<abstract><final_super>`. A class that inherits component directly without `<final_super>` gives 3680 (Build-verified (v43.00)). Its derived classes may or may not have it.
- Do not use the name `Log` (it clashes with the `Log` function in `/Verse.org/Verse`, giving 3588 / 3532; see [NameResolutionAndModules](NameResolutionAndModules.md)).

### Files and modules
- Order `using` as "engine standard, then your own project, then assets", separated by blank lines.
- One system = one module. One file = one role (split even small general-purpose functions into files by role).
- A .verse file name must be unique across the whole project.

### Logging
- Prefix `Print` output with `[component name]`.
- Do not write logs after a wait (`Sleep(Inf)` and the like); they are never reached.

### Must-check items (directly tied to bugs)
- Is a function with side effects called inside an if condition or a `not`? (see [FailableRollback](FailableRollback.md))
- Is the return value of `Subscribe` being discarded? (see [SubscriptionLifecycle](SubscriptionLifecycle.md))
- Does a wait function in a race branch have a path that returns immediately? (see [RaceSyncBranch](RaceSyncBranch.md))
- Does a spawned delayed task have a generation check? (see [SpawnGenerationGuard](SpawnGenerationGuard.md))
- Is a persistent weak_map touched from anywhere other than its entry functions? (see [SaveDataPatterns](SaveDataPatterns.md))
- Is a scene_event being consumed with `true`? (see [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md))
- Are values of different types (int and float, an option and its contents) compared with `=`? (see [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md))
- Is an event with several waiters being used as a work queue where one Signal wakes only one waiter? (Everyone who has Awaited so far wakes up. Verified (v43.00); see [EventAndTaskSemantics](EventAndTaskSemantics.md))
- Is a var that should not be overwritten from outside written as `var<private> X<public>`? (see [AccessSpecifiers](AccessSpecifiers.md))

### Design style (checklist; conventions adopted across several projects)
- **Do not write double negatives.** Test success with `X.GetSuccess[]`. Do not use `not X.GetError[]`. `if (X.GetError[])`, where the intent is to catch the error, is fine. Do not stack negations in your own function names and flags either.
- **Choose the return shape by "must this not be rolled back?"**: if there is a side effect that must not be rolled back, use `result`; if there are no side effects, `<decides>`; if async or no_rollback is involved, `result` or `logic` (`<suspends>` cannot be made `<decides>`; see [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)).
- **Bundle maps that grow and shrink together into one**: a group of maps that are added to and removed from together with the same key becomes a struct, held in a single map. If it has (or may get) a `var`, make it a class.
- **Do not line up mutually exclusive logics**: flags where priority picks exactly one become a single enum (strength order can be expressed by the enum values too). Rather than switching a mode with a setting, make subclasses that represent the state itself, so no `@editable` is needed (sections 10 and 11 of [`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)).
- **Do not compare strings**: kinds become an enum; empty string = unset becomes an option (turn an `@editable` string into an option once, at the point you read it); hand-typed string IDs become a direct reference or a constant in one place; numeric sentinels (-1 = invalid and so on) also become an option. Strings are for tags, communication protocols, save keys and display text only.
- **Do not write a string-to-message conversion function.** For message fields that cannot be set from MCP, hold them in a derived class via override.
- **Put attributes on their own line**: write `@editable` and other attributes one per line and start the field on the next line. Do not pack a body into `{ … ; … }` or `if (…): statement`; break the line and indent it.
- **Group `@editable` fields at the top of the class** (adding a script that checks and fixes the order mechanically keeps it from drifting).
- **Separate management from features**: put state, its rules, the entry points that change it and the entry points that read it on the management side. Features (display switching, sending and receiving events) hold no state and call the management entry points. The management side does not know the features and notifies them by events. If several features carry the same counting, list or judgment, lift it up. Do not rename the class of an already placed component; move its contents into a management class instead.
- **A base class holds only the shared flow**: the base does not branch on the kind of derived class (telling kinds apart by cast, or asking at run time for a value a derived class decides with `<final>`). Do not put fields only derived classes use in the base (section 10 of [`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)).
- **Comments explain; history goes to the changelog**: use comments to explain functions, classes and parameters, and move dates, record numbers and "it used to be ..." to the changelog document. Keep only the "why", reworded.

### An example that follows the conventions
`@editable` at the top, an enum for exclusive states, `<final_super>`, a `Print` prefix, `GetSuccess[]`, and side effects outside conditions.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }

# Do not line up mutually exclusive logic flags; use one enum
door_state<public> := enum:
    Locked
    Opening
    Open

# A reward door. Attach it to an entity and call TryUnlock from the code that uses a key
reward_door_component<public> := class<final_super>(component):
    # Put @editable fields at the top of the class
    @editable
    StartLocked<public>:logic = true

    @editable
    RequiredKeys<public>:int = 1

    var State<private>:door_state = door_state.Locked

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (not StartLocked?):
            set State = door_state.Open
        Print("[reward_door_component] started")

    # Checks are <decides>. Do not give them negative names (no names like IsNotOpen)
    IsOpen<public>()<decides><transacts>:void =
        State = door_state.Open

    # Receive the grant (a side effect) outside the condition and test success with GetSuccess[]
    TryUnlock<public>(Inv:inventory_component, Keys:int, Reward:entity):void =
        if (IsOpen[]):
            return
        if (Keys >= RequiredKeys):
            set State = door_state.Open
            Result := Inv.AddItemDistribute(Reward)
            if (Result.GetSuccess[]):
                Print("[reward_door_component] gave the reward")
            else:
                Print("[reward_door_component] opened, but could not give the reward")
```
(type-checked, v44.00)

### Running static checks (a method learned from running v43.00 to v43.12)
- The defects that came up most often in past reviews were of kinds that grep can list as candidates (rollbacks, missing generation checks after `Sleep`, discarded subscription return values, lowercase local names and so on). Save the first result of a static-check script as a baseline and make only findings that grow beyond the baseline a failure (exit code 1). This stops recurring patterns every time you write code without forcing all existing findings to be fixed at once. Label low-precision items "candidate" and put them in the baseline. A person approves updates to the baseline.
- Read an external checker's OK together with the number of files it read (see section 8 of [CompileErrorCodes](CompileErrorCodes.md)).

### Official naming and format (Official docs)
- Variables, constants, functions, fields, methods and modules (every segment of a path too) are PascalCase; class / struct / enum and their enumerators are snake_case; type parameters are a single lowercase letter or a short name. Indent with 4 spaces.
- Identifiers are ASCII only (Japanese names are not allowed). A lone `_` is reserved.
- `<# ... #>` can nest and can be written in the middle of a line. Use it to disable a whole chunk of code that contains comments.

### Material to give an AI (Official docs)
- The "example" code on the Book of Verse syntax-check page is NoCompile and mixes in ways of writing that do not match the main text's rules (such as untyped definitions inside a class). Prefer the main text's tested code examples.
- Some book samples may contain writing that does not pass a UEFN v43.00 build. Do not copy them as they are; confirm with a build (which syntax fails has not been checked here).

## Anti-patterns
- Standardizing on "personal taste" without checking the basis of a convention.
- Representing state with a row of logic flags and re-deciding their combined priority in many places.

## Related
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [FailableRollback](FailableRollback.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [AccessSpecifiers](AccessSpecifiers.md)
- [CompileErrorCodes](CompileErrorCodes.md)
