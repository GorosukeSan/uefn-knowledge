# Compatibility rules after publishing (deletion, renaming, effects, specifiers)

> Summary: In Verse, a published definition can be neither deleted nor renamed, and its kind cannot change. Return types and effects can only be narrowed, parameters can only be widened, and an overridable method can change nothing. Publish strictly at first (final, internal, few effects) and loosen later. Unverified: how far an island publish actually enforces this has not been confirmed.
> Applies to: UEFN v44.00 | Confidence: Official docs

## Problem / Background
- The compatibility check at publish time turns deletion, renaming and specifier changes into errors.
- Specifiers that cannot be changed later (`<castable>`, closed enum, persistable) tend to be added at the start without much thought.

## Solution

### 1. Definitions (Official docs)
- Deleting a public definition, renaming it (treated as delete + add) and changing its kind (class → struct, etc.) are errors at publish time.
- Values may change. Types may change if they are narrowed (rational → int, etc.). In the current island implementation, updating an immutable value is reflected in newly started island instances.

### 2. Functions and methods (Official docs)
- For final methods and module functions, you can narrow the return type, widen parameters, reduce effects, relax type-parameter constraints, and add named parameters with defaults.
- For non-final instance methods, parameters, return type and effects are all fixed.
- Overloads cannot be deleted.
- Reducing effects is compatible; adding effects is a breaking change. Give a function that might read future state `<reads>` even if it is pure today.
- A function without `<reads>` (`<computes>` etc.) is regarded as promising "same output for the same input", and its body cannot change after publishing. Unverified (how this applies on an island). Do not add `<computes>` to a public API casually.

### 3. Class specifiers (Official docs)
| Change | Allowed? |
|---|---|
| non-final → final, non-unique → unique, abstract → non-abstract | Yes |
| The reverse | No |
| Adding or removing `<castable>` | No (also inherited by subclasses) |
| Removing `<final_super>`, changing the parent | No |
| Adding an inheritance relation | Only for non-abstract classes (abstract and interface are fixed) |
- Choose `enum` closed / open on the assumption that it cannot change after publishing. Use open for things that may grow (weapon kinds, enemy kinds) and closed for things that will not (compass directions, basic states).
- Changing an enum after publishing (official docs: Book of Verse): for a closed enum, adding, removing, reordering, renaming enumerators and making it open are all disallowed. An open enum allows adding and reordering, but not removing or renaming. However, there is a record suggesting that values placed in the level for an `@editable` enum are saved by position, so even for an open enum, do not insert or reorder; append at the end (→ [02_SceneGraphDesign/EditableDesign](../02_SceneGraphDesign/EditableDesign.md), section 9).
- Persistable rules → [PersistableTypeRules](PersistableTypeRules.md).

### 4. Access (Official docs)
It can be widened but not narrowed. The same applies to constructor access.

### 5. How standard APIs are handled (confirmed by digest diffs and release notes)
- Standard APIs that disappeared between v42.40 and v43.00 were either `@experimental` in the v42.40 digest (`progress_quest_objective`, `FieldOfViewDegrees`) or accessories of an experimental feature (the Scene Graph camera constant `GlobalModifierPosition`, and members of the v42 Progression quest, which carry no marker individually), plus one `<protected>` field of an item asset. Some APIs of experimental features were deleted or renamed without notice in v43.00 and v44.00. So besides being unusable in a published island, use them even in test code on the assumption that they break in the next version.
- Non-experimental APIs are not deleted; they stay with `@deprecated {Message := "Use ... instead."}` pointing to the replacement (`GetPurchasedEntitlements` / `price_vbucks` in `/Fortnite.com/Marketplace`, `tag_view` in v43, and others). When replacing your own public API, keep the old name and forward it to the new one.
```verse
using { /Verse.org/Simulation }

score_rules<public> := module:
    # The new name
    PointsForHits<public>(Hits:int)<reads>:int =
        Hits * 10

    # Keep the old name and forward it to the new one (do not change parameters, return type or effects)
    ScoreForHits<public>(Hits:int)<reads>:int =
        PointsForHits(Hits)
```
(type-checked, v44.00)
- The same practice held from v43.12 to v44.00 (confirmed by digest diffs). The APIs that disappeared (`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`, `fort_skydive_component.TerminalVelocity` and others, `fort_locomotion_component.SprintSpeed`, `weighted_loot_pool.Options`, `health_component.HealthPools`, Perception's `GetCurrent*Data`, `FarClippingPlaneDistance`) all belonged to features that were `@experimental` in the v43.12 digest. In v44.00, experimental features were unmarked only in the version where they became official, after their shape had changed (camera, movement and Health had `@experimental` removed at the same time as deletions and splits).
- What can now be published and what still cannot (release notes (v44.00); whether a publish actually went through has not been confirmed):
  - Publishable: Scene Graph cameras, camera modifiers and modifier stacks, the Health / Damage pipeline, Custom Player Character (Fort Player Template and the Cosmetic API), and movement components (`fort_locomotion` and others; those that lost `@experimental` in the digest).
  - Still experimental (cannot be published): Scene Graph Input, Scene Graph Navigation, outfits for NPCs (`guard_template`), LootPools, the FOV camera modifier (`fort_field_of_view_camera_modifier`), `timer` / `playable`, `classifiable_subset`.
  - Check for `@experimental` in the digest for each version (→ [ApiBehaviorGotchas](ApiBehaviorGotchas.md), section 8).
- What changed in v44.10:
  - The new `timeline` class (`/Verse.org/Timeline`) is `@experimental` (declaration in the v44.10 digest; whether publishing blocks it is unverified). Assume it cannot be used on an island you publish (→ [TimerAndPlayable](TimerAndPlayable.md), section 7).
  - When loading persistent data fails, the player also fails to join (official docs: v44.10 release notes; not verified in a session. → [PersistableTypeRules](PersistableTypeRules.md), section 6).
  - The NPC behaviour drivers `navigable` (`navigatable` in the digest), `focus_interface` and `fort_leashable` are removed (official docs: v44.10 release notes; the v44.10 digest still declares them). They were `@deprecated` in v43.00: an example of deprecation followed by removal.
- `/UnrealEngine.com/Temporary/SpatialMath` is not experimental, so it is migrated in stages starting with a deprecation notice rather than removed outright (release notes (v44.00) → [SpatialMathTypes](SpatialMathTypes.md), section 5).
- New names are added with an `@available {MinUploadedAtFNVersion := ...}` guard that "shows them only to islands uploaded at or after that version" (→ [NameResolutionAndModules](NameResolutionAndModules.md)).

### 6. Deprecation by language version (Official docs)
A deprecated form first appears as a warning on save, and becomes an error when you raise the language version. Deprecated in version 1: putting a failable expression inside `set` (explicit handling is needed), implicit blocks that mix separators such as newlines and commas, and using `local` as an ordinary identifier. These tend to trip you up when porting old samples.

### 7. For code that has become unusable, "keep the class and `@editable`, comment out only the body" (Verified (v43.00–v43.12; build and read-back of all entities))
- When an experimental API is retired or deprecated and the body can no longer work, deleting the class body or fields makes components placed in the level drop from their placement on save (validation can also fail on broken references). Keep the class, `@editable` and enum, comment out only the parts that call the API, and log "disabled" at runtime. Add a marker (e.g. `[EXP-OFF]`) so you can restore it later with grep.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A component whose body can no longer work. Keep the class and @editable (deleting them drops it from placements)
old_effect_component<public> := class<final_super>(component):
    @editable
    EffectSeconds<public>:float = 2.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # [EXP-OFF] The part that called the retired API. Find it by this marker when restoring
        # PlayRemovedEffect(EffectSeconds)
        Print("old_effect_component is disabled")
```
(type-checked, v44.00)
- Find experimental identifiers by mechanically collecting `@experimental` from the digest and matching against all `.verse` files. Exclude false positives from your own same-named variables.
- Treat deleting the class as a separate task, after confirming through MCP that no entity in the level or prefabs has that component.

## Anti-patterns
- Starting a public API as abstract, non-final and public.
- Adding `<castable>` with no plan to treat the type as a value (it can never be removed).

## Related
- [PersistableTypeRules](PersistableTypeRules.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [SpatialMathTypes](SpatialMathTypes.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
