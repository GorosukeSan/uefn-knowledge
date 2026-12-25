# Rules for inheritance, override, super and shadowing

> Summary: Call the parent's implementation with `(super:)Method()`. `super{}` creates a new parent instance and is a different thing. An override needs an identical signature: effects cannot be widened and the return type can only be narrowed. Declarations that hide an outer name (shadowing) are banned entirely (3532). Refer to this when building class hierarchies or writing overrides.
> Applies to: UEFN v43.00

## Problem / Background
- Writing `super{}.Describe()` runs on a newly created parent instance, not the current object, so it cannot see your state. It can also stop being treated as an override.
- Widening the effects or return type of an override produces "override target not found" and "name collision" together, which hides the cause.
- Writing a qualified `(c:)F` without `<override>` adds a new method instead of overriding.

## Solution

### 1. `(super:)` and `super{}` are different things
```verse
using { /Verse.org/Simulation }

base_unit<public> := class:
    Describe<public>()<transacts>:string = "unit"

archer<public> := class(base_unit):
    Describe<override>()<transacts>:string =
        "archer/" + (super:)Describe()   # runs the parent's implementation on the same object
        # super{}.Describe() creates a new parent instance and calls it (different thing)

# The calling class. Call ShowAll from the code that displays the squad
unit_roster<public> := class:
    Units<public>:[]base_unit = array{base_unit{}, archer{}}

    ShowAll<public>():void =
        for (Unit : Units):
            Print(Unit.Describe())   # the override of the actual type is called
```
(type-checked, v44.00)
- `super{}` is treated like creating the parent with `parent{}`. If the parent class has no effect specifier, it works only in a method with no specifier or with `<transacts>`; in a `<computes>` or `<reads>` method it is 3512. Changing that method to `<transacts>` widens the effect when the parent method is `<reads>` or lower, so it is no longer seen as an override (3523). See [super](../../verse-language/super.md).
- Methods called from a parent method are virtually dispatched. Even inside the parent's implementation reached via `(super:)`, the child's override is called.

### 2. Override rules
- Single inheritance only (multiple interfaces are allowed).
- `<override>` needs an identical signature. The return type may only be narrowed to a subtype. Effects cannot be widened.
- A subclass cannot declare a field with the same name as the parent's without `<override>` (3532).
- Declaring a method without a body in a non-abstract class gives 3591.
- Classes can only be defined at module scope (a class inside a class or function gives 3502). Use modules to nest.

### 3. Defining a method with a qualified name creates a separate method
- Writing `(sub:)F` without `<override>` while an inherited `F` exists leaves two methods. From then on `X.F(1)` gives 3518 (multiple overloads match) and every call needs qualification such as `X.(base:)F(1)`.
- When two interfaces have a member with the same name, qualify them as in `(iface_a:)Run<override>` and implement each separately.
```verse
using { /Verse.org/Simulation }

runner<public> := interface:
    Run<public>():string

timer_owner<public> := interface:
    Run<public>():string

# Implement the same-named members of two interfaces separately, with qualification
lap_timer<public> := class(runner, timer_owner):
    (runner:)Run<override>():string = "run"
    (timer_owner:)Run<override>():string = "time"

# The caller also qualifies to choose which Run
lap_demo<public> := class:
    Show<public>(Timer:lap_timer):void =
        Print(Timer.(runner:)Run())
        Print(Timer.(timer_owner:)Run())
```
(type-checked, v44.00)

### 4. Shadowing is banned entirely
- A declaration with the same name as one in an outer scope is an error (3532) regardless of nesting depth or definition order. This covers local variables and fields, methods and module-level functions, nested modules and outer names, and redeclaration inside if / for.
- Watch for writing `Count := 1` when you meant to assign to an existing var (the correct form is `set Count = 1`).
- The `(local:)` qualifier exists. The v43 digest itself uses it for parameters, such as `(local:)Red:float` and `(local:)Prompt:message` (where a parameter name overlaps a function or field name in the same scope). The identifier `local` was deprecated in language version 1 (→ [Verse API migration when updating UEFN versions](VersionMigration.md)).
- Use it when a parameter or local variable would end up with the same name as an outer definition. In your own code, though, making the name more specific is more readable (→ [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md), section 1).
```verse
SetRespawn((local:)Respawn:logic):void =   # no collision even if a method named Respawn exists
    set RespawnEnabled = (local:)Respawn   # qualify it in the body too
```
### 5. Properties of `<final>` / `<unique>` / interface
- `<final>` can go on a class (no inheritance), a method (no further override) or a field (cannot be overwritten in an archetype, default value required). For a class, write it on **the class side**: `my_class := class<final>:`. Written on the identifier side (`my_class<final> := class:`), it gives 3596 with the v44.10 type checker. In v43.00 it was ignored without an error and the class stayed inheritable. Putting it on an interface or struct type itself gives 3596. On an interface member it makes the implementation mandatory and propagates to inheritors.
- A class without `<unique>` cannot be compared with `=` and cannot be a map key. With `<unique>` it compares by identity. Implementing one `<unique>` interface also makes the class unique. Even if a unique instance is written as a default value, each created object gets its own separate instance.
- An interface can have fields with defaults, methods with bodies, and `var`. If two interfaces have fields with the same name, they are separate entities (distinguish with `(iface_a:)Power`). Diamond inheritance is possible, but writing the same interface directly twice, as in `class(i, i)`, gives 3592.

### 6. `<final_super>` fixes the "lineage"
`<final_super>` does not forbid inheritance; it guarantees that "this class is a direct child of its base, and no class can later be inserted between them". `GetCastableFinalSuperClass[base, Instance]` returns the `<final_super>` class that directly inherits base (the representative of the lineage), or fails if there is none. It is the basis of how a Scene Graph component decides "one per kind".

### 7. Do not override a message field's default in a `description_component` derivative
- Creating a `description_component` derivative per item and giving it a name with `var Name<override>:message = constant` passes a standalone Verse type checker run outside UEFN but produces an error in UEFN's BuildAll (v43.10; the digest declares `var Name<override>:message = external {}`).
- Doing the `set` in `OnAddedToScene`, after `(super:)OnAddedToScene()`, passes.

```verse
item_name_description := class(description_component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        set Name = ItemDisplayName      # a message constant (localizes)
```
- An error where a field name added to the derivative collides with an existing name can also appear only in UEFN's BuildAll (avoid generic names; [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md), section 1).

### 8. Values of non-inheritable standard components cannot be tuned with `<override>`
- For types that cannot be inherited and whose values cannot be rewritten, such as a weapon trace component (`class<internal>`, `private var`), changing behaviour via `<override>` is not possible. Instead, write your own component that remembers the prefab's initial values and applies values when conditions change, and attach it next to the standard component.

### 9. `(super:)` can only be called inside the same function (3612)
- Calling `(super:)Drop(…)` from a different function (e.g. `PlaceInWorld`) gives 3612. To use the parent's behaviour, call it from the body of the overriding function. If you need another entry point, add a small `<protected>` function on the parent side that calls the parent's logic.

### 10. Viewpoints for reviewing base classes
- How to spot work a parent must not hold: (a) the base branches on the child's kind via casts, (b) the base branches on a value the child decides (e.g. whether to keep something on respawn), (c) every child overrides it, so the base body is never used, (d) the same logic is duplicated in base and derived. A base should hold only the "flow" and the "gaps" (declarations the children fill).
- A body that calls `(super:)` inside an `override` is alive, so exclude it from automatic detection (it would be a false positive).

## Anti-patterns
- Writing `super{}.Method()` when you meant to call the parent's implementation.
- Adding effects to silence an override error (widening makes it no longer an override).
- Defining a method with a qualified name and unknowingly ending up with two methods of the same name.

## Related
- [Verse API migration when updating UEFN versions](VersionMigration.md)
- [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)
