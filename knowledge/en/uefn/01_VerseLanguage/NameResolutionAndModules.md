# Name collisions, module visibility, and unique file names

> Summary: In Verse, asset folders automatically become modules and can collide with standard-library names or your own identifiers (3588/3532). Up to v42, assets in other folders were internal and not visible (3593). A .verse file name must be unique across the whole project. Refer to this when creating new files, fields or folders.
> Applies to: UEFN v44.00

## Problem / Background
- An asset folder named `Character`, `UI` or `Animations` creates a module of the same name, which collides with the standard `Character.WeaponSecondary` input action or with a field named `Animations` (3588).
- Generic names such as `Round` (the standard `Round(:float)`), `Character`, `Start`, `Distance` and `Target` easily collide with standard functions, class fields and parameter names (3532/3588).
- The name `Log` (variable, field or class) collides with the `Log` function in `/Verse.org/Verse` and gives 3588 / 3532. Give logging classes other names such as `probe_log` or `event_log`.
- Adding `using { /Fortnite.com/Devices }` to an existing file can collide with existing members such as `Animation`.
- Up to v42: referencing UMG / VFX / Geometry / Texture assets in another folder from Verse gave 3593 (internal module). The v43.00 release notes change this: a module holding reflected assets is visible from the whole project. When 3593 appears, expose the asset with a module declaration without moving it (see [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)). Do not move or duplicate the asset.
- A .verse file with the same basename is a compile error even in a different folder.
- In v44.00 a `UI` module was added to `/Verse.org/SceneGraph`; a file that uses your own `UI` folder and also uses SceneGraph gets 3588 (Solution 9).

## Solution

### 1. Avoid collision-prone names; use specific ones
`Animations` -> `PlayerAnimations`, `Categories` -> `MenuCategories`, `Target` -> `TargetRarity`, `Round` -> `RoundNumber`. Do not let a parameter or local name equal a class field name.

### 2. Fully qualify standard symbols
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Fortnite.com/Input }

input_bindings<public> := module:
    # Even if your project has a Character / UI folder (= a module of the same name), qualifying resolves to one
    SecondaryAction<public>:input_action(logic) = (/Fortnite.com/Input:)Character.WeaponSecondary
    BackAction<public>:input_action(logic) = (/Verse.org/Input:)UI.Back
```
(type-checked, v44.00)
- Callers read them through this module's name, as in `input_bindings.SecondaryAction`. The `input_action` type lives in `/Verse.org/Assets`, so that using is also required.

### 3. Avoid colliding usings
If adding a `using` of a large standard module (such as `/Fortnite.com/Devices`) to an existing file causes a collision, move the code that handles those devices into a separate file/component, or go through your own wrapper module.

### 4. Declare asset folders `<public>` in a module file
```verse
# A .verse file that exposes assets (example)
UI<public> := module:
    Loading<public> := module:
```
- You need to add an entry every time you add a folder.
- For folders you do not manage yourself, do not move or duplicate the assets; only add the public declaration.
- Combine with asset reflection (`EnableVerseAssetReflection`) and reference with `using { UI.Loading }`.

### 5. One system = one module; use access specifiers deliberately
- Declare every system as `XxxSystem<public> := module {}` and reuse it from other systems with `using { XxxSystem }`.
- Helper extension methods inside a system are `<internal>` (the same extension-method name defined in several systems does not collide), hooks that derived classes must implement are `<protected>`, state is `<private>`, and editor exposure is `<public>` + `@editable`.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1 system = 1 module. Other systems use it with using { ScoreSystem }
ScoreSystem<public> := module:
    # Extension methods used only inside the system are <internal> (no collision even if another system has the same name)
    (Value:int).ClampScore<internal>():int =
        if (Value < 0) then 0 else Value

    score_component<public> := class<final_super>(component):
        # Values set in the editor are <public> + @editable. Put them at the top of the class
        @editable
        StartScore<public>:int = 0

        # State is <private>
        var Score<private>:int = 0

        OnBeginSimulation<override>():void =
            (super:)OnBeginSimulation()
            set Score = StartScore.ClampScore()

        # The entry point other systems call is <public>
        AddScore<public>(Amount:int):void =
            set Score = (Score + Amount).ClampScore()
            OnScoreChanged(Score)

        # Hooks for derived classes to implement are <protected>
        OnScoreChanged<protected>(NewScore:int):void = {}

    bonus_score_component<public> := class<final_super>(score_component):
        OnScoreChanged<override>(NewScore:int):void = Print("{NewScore}")
```
(type-checked, v44.00)

### 6. .verse file names are unique across the project
Before creating a file, search all of Content case-insensitively. When renaming, search Verse code and documents for references to the old name.

### 7. Rules for modules and using
- **A Verse folder name (= module name) that starts with a digit gives 3005** (`invalid module name '01_…'`). To sort by number, start with a letter, such as `Z01_…`.
- **Do not mix a folder that holds .verse files with an asset folder of the same name**. Putting a .verse file in a folder turns the folder name into an internal Verse module, which collides with the types generated from assets under the same folder (for example prefabs in `<Folder>/Prefabs`) and breaks the build. Give the code folder and the asset folder different names (for example `<Feature>Code` and `<Feature>`). The build passes once they are under separate names.
- **Do not create a folder under another parent with the same name as a top-level System** (for example `_Test/FooSystem/` next to `FooSystem/`). Because the folder name is the module name, two modules named `FooSystem` exist and `using { FooSystem }` gives 3588 (ambiguous). Rename test/sample folders, e.g. `_Test/FooSystemTest/`.
- **Moving a .verse file to another folder changes the class path of the components in it** (`<old folder>-<class>` -> `<new folder>-<class>`). Entities that were already placed keep a component with the old path, so re-attach after moving. Do the move before you start placing.
- The folder name is the module name, and .verse files in the same folder can reference each other without an import. However, `using { /Fortnite.com/Devices }` and the like apply per file, so write it in each file after splitting a file.
- `using` can only be written at the top level of a file or module. Inside a class body it gives 3537; as an expression inside a function it gives 3669. As an exception, inside a function `using{LocalObj}` with a local variable or parameter lets you write that object's members without qualification (only inside that block and only after the line).
- Import nested modules from the parent down (writing `using { Child }` before the parent gives 3506). Writing `using { Parent.Child }` directly is also fine. Paths are case-sensitive (a mistake gives 3587).
- A module body can contain only definitions (an expression gives 3560). Data definitions must state their type (`Limit := 100` gives 3547). A module is not a value and cannot be a variable or parameter (use an interface and an instance if you need to swap it).
- Circular imports between modules are forbidden. In a v44.10 build, two modules in one file that `using` each other produce no error, but do not rely on it: move shared types and interfaces into a third module to make dependencies one-directional.
- `Alias := import(/Path)` creates an alias for a module (module scope only).
- The `(M:)F` qualifier only selects one of the F that are already in scope, so without a using it is an unknown identifier. Dot-separated `Top.M.F()` needs no using.
- If two used modules contain the same name, an unqualified reference gives 3588 / 3532. **It can also collide with names added later to the standard library** (for example your own array extension `Last` versus the standard `Last`). This is a typical cause of a build suddenly breaking after a UEFN update. When it collides, qualify it, as in `MyModule.(MyModule:)Last(X)`.
- A local variable or parameter with the same name as something in an external module does not collide if you declare it as `(local:)X` and also write `(local:)X` where you use it. The v43 digest itself uses this qualifier on parameter names (-> step 4 of [Rules for inheritance, override, super and shadowing](InheritanceAndOverride.md)). For readability, first prefer avoiding the collision with specific names (1).
- 3532 (AmbiguousDefinition) is a collision on the **defining** side; 3588 (AmbiguousIdentifier) is ambiguity on the **using** side.
- Rules for access specifiers -> [Access specifiers](AccessSpecifiers.md).

### 8. Names that collide easily
- If a function in a shared library has a local variable named `Character`, it gives 3532 / 3588 when the importing project has a `Character` module. In code you distribute, avoid generic nouns as local names and use specific ones such as `FortCharacter`. It does not appear when the library is checked alone, so check it together with the importing project.
- Enum value names cannot equal standard function names either. For example, `Floor` overlaps the standard `Floor()` and gives 3532.
- An error where a field newly added to a derived class collides with an existing name can appear only in UEFN BuildAll and not in the external type checker (see step 7 of [Rules for inheritance, override, super and shadowing](InheritanceAndOverride.md) and step 5 of [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)).
- A function parameter named `Sound` collides with an asset module `/<Project>/Sound` and gives 3588 / 3532. Rename it to something specific such as `CompleteSound`. The built-in `Join` cannot be used as an enum value or variable name (3532), and a field and a function with the same name in one class also collide.
- Keep names of parameters, variables, fields and functions away from both asset module names (`Sound`, `Texture`, `Animations`, ...) and built-in function names. The collision surfaces as an error on the caller's side, so it is easy to miss that the cause is a definition in another file.

### 9. Collision with the `UI` that was later added to a standard module
- In v44.00 a child module named `UI` was added to `/Verse.org/SceneGraph` (empty as of v44.00). If your project has a `UI` folder (= `UI` module) and a file that references it also has `using { /Verse.org/SceneGraph }`, `UI` gives 3588 "Ambiguous identifier". It is the same for `using { UI.Sub }` and for `UI.Sub.X` in the body.
- Fix: write it from the parent module (if the folder containing `UI` is `Parent`, `using { Parent.UI.Sub }`). Use a relative module path from your own project's modules, and do not write paths that contain an account name.
```verse
# Parent is a module of your own project
using { /Verse.org/SceneGraph }
# using { UI.Sub }          # 3588 in v44.00
using { Parent.UI.Sub }     # writing from the parent module resolves to one
```
- Empty modules are not listed in the digest, so an external type checker that only reads the digest cannot detect this. Confirm with UEFN BuildAll.
- The same happens with names such as `/Fortnite.com/UI/Map`: in a file where you define your own `Map` and also use `/Fortnite.com/UI`, `Map` gives 3588. If you use generic folder names such as `UI` or `Map`, make it a habit to write usings from the parent.
- In v44.00, the `Ambiguous identifier` that appeared in a file using both "the module that defines a type" and "the module that defines an alias of that type" was fixed. The alias and the original are treated as one type, with the original taking priority. What was fixed is the ambiguity of types; ambiguity of functions and operators (3518 → section 8 of [Converting between the two SpatialMath families](SpatialMathTypes.md)) remains a separate problem.

### 10. Visibility changes and names added in v43
- In v43, modules that own reflected assets became visible across the whole project, so an asset folder's name can collide with names in other files. If a collision occurs, add a qualifier or review the usings.
- In v43.00 the array `Last[]` / `Last[OffsetFromLast]` were added to `/Verse.org/Verse` (`@available{MinUploadedAtFNVersion := 4300}`). If you have your own `Last[]` extension method, its definition gives 3532 and its callers give 3518 (a real example of "names added later to the standard library" in step 7).

## Anti-patterns
- Starting a Verse folder name with a digit such as `01_…` (3005).
- Mixing .verse files and assets (prefabs, etc.) under a folder of the same name (collides with generated types and breaks the build).
- Creating a System folder with the same name as the main one under a test folder (two modules of the same name; `using` becomes ambiguous).
- Moving a .verse file to another folder after placing its components (the class path changes and the placed components stay on the old one).
- Using generic names such as `Character`, `UI`, `Round`, `Start` for module names, field names or enumerators.
- Copying or moving assets into a Verse code folder to avoid 3593 (causes broken references).
- Defining the same utility (such as `ToMessage`) as `<public>` in several files.

## Related
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [AccessSpecifiers.md](AccessSpecifiers.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
