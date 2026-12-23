# Class and type design (castable keys, concrete, template method, inheritance constraints)

> Summary: Use `<castable>` classes rather than strings for keys and routing, and use `concrete_subtype` in `@editable`. A base component holds the flow as `<abstract><final_super>`, and derived classes only fill in protected hooks. Most standard Fortnite components cannot have their defaults changed by inheritance. Refer to this when designing class hierarchies or type parameters.
> Applies to: UEFN v43.00 | Confidence: Partially verified (each item carries its own marker; section 9 mixes official docs and Unverified items)

## Problem / Background
- With string keys, a spelling mistake is not noticed until runtime.
- `@editable` does not accept `castable_subtype(...)` (3604).
- A generic tag-search function with two type parameters gave 3509.
- Derived classes of `entitlement` / `entitlement_offer` cannot be passed to `@editable` or APIs unless they are `<concrete>`. Passing the base `entitlement` type to `GetPurchasedEntitlements` never returns.
- Some standard Fortnite components (such as weapon trace components) are `class<internal>` with values as `var<private>` in the digest, and their defaults cannot be changed with `<override>`.

## Solution

### 1. Keys are `<abstract><castable>` classes; @editable uses concrete_subtype
```verse
# fragment
route_key := class<abstract><castable>:
no_route_key := class<concrete>(route_key):   # placeholder that matches nothing (for the default)

router_component := class<final_super>(component):
    @editable
    Key:concrete_subtype(route_key) = no_route_key

    Matches(Incoming:route_key)<decides><transacts>:void =
        Key[Incoming]                          # match by cast (put inside the class because it uses the field Key)
```
### 2. Keep type parameters minimal and cast to concrete types on the caller side
A generic function that takes two types, a tag type and a concrete device type, gives 3509. Have the generic side return the base type and do the cast `my_device[Found]` on the caller side.

### 3. Template method: the base owns the flow, derived classes fill in protected hooks
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Base: owns only the flow (loop and wait); how to create and place is left to derived classes
spawner_component<public> := class<abstract><final_super>(component):
    @editable
    Interval<public>:float = 5.0

    # Hooks that derived classes fill in (protected)
    CreateSpawned<protected>()<transacts>:entity
    PlaceSpawned<protected>(Spawned:entity):void

    # The engine calls this when simulation starts
    OnSimulate<override>()<suspends>:void =
        loop:
            Spawned := CreateSpawned()
            PlaceSpawned(Spawned)
            Sleep(Interval)

# Derived: fills in only the hooks. Attach it to an entity
child_spawner_component<public> := class<final_super>(spawner_component):
    CreateSpawned<override>()<transacts>:entity =
        entity{}

    PlaceSpawned<override>(Spawned:entity):void =
        Entity.AddEntities(array{Spawned})
```
(type-checked, v44.00)
- Lifecycle, event subscription and cleanup are concentrated in the base.
- Concrete classes often get `<final_super>` as well.
- Defaults of the base's `@editable` can be `<override>`n in a derived class (for example, swap only the input action to make a different item from the same base).

### 4. Share APIs through inheritance of argument classes and downcasting
Make argument classes inherit, as in `begin_args{Player}` <- `begin_with_companion_args{Companion}`, and downcast on the receiving side with `begin_with_companion_args[Args]`. For rewards and the like, collect abstract components with `FindDescendantComponents` and call them, so that attaching a component is enough to combine them.
```verse
using { /Verse.org/Simulation }

# Argument class. Extra information is added in derived classes
begin_args<public> := class:
    Player<public>:agent

begin_with_companion_args<public> := class(begin_args):
    Companion<public>:agent

# A class that receives the start. The side announcing the start passes an argument object to OnBegin
stage_starter<public> := class:
    OnBegin<public>(Args:begin_args):void =
        # Downcast on the receiving side (a downcast does not need <castable>)
        if (WithCompanion := begin_with_companion_args[Args]):
            Print("start with a companion")
        else:
            Print("start alone")

    # Caller: a derived argument can be passed to the shared entry point as is
    StartPair<public>(Player:agent, Companion:agent):void =
        OnBegin(begin_with_companion_args{Player := Player, Companion := Companion})
```
(type-checked, v44.00)

### 5. Use an interface as a mixin
An interface can hold fields with initial values (`event`) and default implementations (-> [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)). There is also an example where `runnable.Run()` has a default of `Sleep(Inf)`.

### 6. Write standard component values at runtime through public setters
For standard components whose defaults cannot be changed by inheritance, call public setters such as `SetDamage()` at runtime. Even for inheritable ones (projectile families and the like), the inherited defaults cannot be changed from Verse and are set on the prefab side.
- In v43, `<final>` was removed from built-in entity classes (confirmed in the v43 digest: `pistol_template` / `assault_rifle_template` / `sub_machine_gun_template` / `shotgun_template` / `held_item_template` went from `class<concrete><final>(entity)` to `class<concrete>(entity)`, and `<internal>` was also removed from `projectile_template`). `<final>` was also removed from the individual entity classes of `Items` (about 300) and `Weapons` (about 1100) (changes to existing classes, not new additions).
  - You can inherit in Verse and `AddEntities` (Verified (v43.00)). When a derived class of `class<concrete>(held_item_template)` was made and spawned, about 10 components, including `item_component` and `fort_item_owner_pose_modifier_component`, were attached automatically.
  - The contents differ depending on what you inherit from, however. When you inherited from an individual weapon class of `Weapons` (the assault-rifle one) and spawned it, there were 7 components (with `item_component`), and neither itself nor its children had `fort_weapon_component` / `fort_trace_weapon_component` (0 child entities). `pistol_template` has `fort_trace_weapon_component` (Verified (v43.00)). If you intend to use it as a weapon, check after spawning that `GetComponent[fort_trace_weapon_component]` succeeds.
  - The release notes' "a prefab made from a template can be cast to the parent class" was not tried as of v43.00 (Unverified).
- Making a "template" with Verse alone (Partially verified (v43.00). Type checking was confirmed against the v43.00 digest; creation of a derived `held_item_template` was confirmed in the editor): both `*_template` and editor prefabs are, in essence, classes that inherit `entity` (prefabs are generated in `Assets.digest.verse`). In Verse too you can inherit, as in `my_item := class<concrete>(held_item_template)`, and `my_item{...}` creates a new instance each time (a copy; there is no way to rewrite a class's defaults at runtime). Add components after creation with `AddComponents` (it cannot be called inside `<transacts>`). If a function takes a class handle (`concrete_subtype(entity)`) as an argument, `T{}` on it fails with V3545 in the editor build (holding it as a class field is shown in step 2 of [RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md); whether it has the same cause as "is not a macro" in step 9 is unconfirmed), so when you want to hand over a blueprint as an argument, pass a class that has a creation function. Places where the native side creates from a handle, such as `fort_ability_projectile_point{Projectile := my_projectile}`, can also be given a derived Verse class. Whether the native side creates it including components added in Verse, and whether a derived Verse class can be handed out as an item, is Unverified.

### 7. Where to put components created at runtime
A class that another system wants to create at runtime with `xxx_component{}` should be placed somewhere visible from outside that system (an accessible module). Split into one for editor placement (with `@editable`) and one for runtime creation (without `@editable`), and move the core logic into a shared extension function.

### 8. Entitlements must be `<concrete>`; do not pass the base type
```verse
# fragment
coin_entitlement := class<concrete>(entitlement):
    Consumable<override>:logic = true
```

### 9. Rules for casts and type values (a mix of official docs and Unverified items; follow each item's marker)
- Every class and interface can be downcast with `derived[X]`, which can fail, and this does not need `<castable>`. `<castable>` is needed only when you take a type as a value and cast with it, as in `castable_subtype(t)`. `<castable>` is inherited by subclasses and cannot be added or removed after publishing (it is put on `route_key` in step 1 because we cast with the type value `Key`).
- There are four types for holding a class type as a value: `type` (anything), `subtype(c)` (a derivative of c), `castable_subtype(c)` (a castable derivative; the base is `<castable>`), and `castable_concrete_subtype(c)` (castable and concrete). Use the concrete kinds to let the editor choose and the castable kinds for runtime type checks (Unverified).
- You can define classes / interfaces / structs that take type parameters (`holder(t:type) := class:`), and `interface1(int)` and `interface1(float)` are different types (Unverified). Passing one to a type that takes no type parameters is an error.
- Parenthesized `T(x)` is for upcasting only and a downcast is an error. `T[x]` works only for classes and interfaces (not int, struct or array). A parametric type (`container(string)[X]`) cannot be a cast target, and `class<castable>` cannot be made parametric. If needed, make a concrete subclass such as `int_container := class<castable>(container(int))`.
- A type held as `concrete_subtype` / `castable_concrete_subtype` can be instantiated with `T{}` only when that type is in a **field** of a class (writing `T{}` on a type received as a parameter gives "is not a macro"). Only defaults are created, and fields cannot be specified like `T{Health := 150}`. An abstract class cannot be put in a concrete_subtype. Compound types such as `subtype([]int)` must be given an alias before use.
- A function that takes a class with a constrained type parameter must write the same constraint in its where clause (`where t:subtype(comparable)`; if it is looser, 3509). One type parameter cannot have several constraints.
- A function's type parameter must be inferable from the arguments (`F(where t:type)` is not allowed).
- The variance of a parametric type is decided by how the type parameter is used (return only -> covariant, parameter only -> contravariant, both -> invariant). A class with `var X:t` is invariant in t and cannot be returned from a parametric function. Recursion is allowed only as self-reference with the same type parameter (`?list_node(t)`).
- Rules for override, super, final and unique -> [InheritanceAndOverride](InheritanceAndOverride.md); initialization -> [ClassInitialization](ClassInitialization.md).

## Anti-patterns
- Routing events by string ID.
- `@editable Key:castable_subtype(...)`.
- Inheriting a standard component and trying to change performance values with `<override>`.

## Related
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [ClassInitialization.md](ClassInitialization.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
