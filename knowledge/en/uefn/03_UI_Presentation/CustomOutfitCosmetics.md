# Dress players in your own look (custom outfits)

> Summary: To make your own mesh a player's outfit, create a prefab from a body template, define a Verse class derived from `fort_outfit_cosmetic`, and `SetCosmetic` it on the loadout component (introduced in v44.00). If any one of these is missing the look does not change.
> Applies to: UEFN v44.00 | Confidence: Official docs (digest declarations and official documentation; not checked in a live session; the sample is type-checked only)

## Problem / Background
- There are three things to prepare (the prefab, the Verse class, the component setting), and the look does not change if any is missing.
- Player outfits are released. Applying them to NPCs (`guard_template`) is `@experimental`, and using it blocks publishing (v44.00 release notes; [NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)).

## Solution

### 1. Create a prefab from a body template and replace the placeholder mesh
- There are four templates: `masculine_medium_outfit_template` / `feminine_medium_outfit_template` / `masculine_large_outfit_template` / `feminine_large_outfit_template` (digest declarations). The template you start from decides the body type.
- Search for "outfit" in the prefab creation window and pick one (Unverified: public information).
- The template contains a placeholder cube mesh. **Remove the placeholder mesh component first**, then add the component for your mesh. An entity can have only one component of each kind.
- Name, description and icon are read from the prefab's `description_component` and `icon_component`.

### 2. Define the class in Verse and put it on
- Derive from `fort_outfit_cosmetic` and assign the prefab to `DefaultCosmeticStyle` in `Styles`. The value is the prefab class name (not `my_prefab{}`). You cannot create a `cosmetic_style` yourself, so use the provided `DefaultCosmeticStyle`. Without it nothing appears and the outfit cannot be worn.
- It is passed as a `castable_concrete_subtype`, so mark the class `<concrete>`.
- **Wear it from the start**: on a player character prefab based on `fort_player_character`, put the outfit class into `CosmeticLoadout` of `fort_cosmetic_loadout_component`, and select that character prefab in the project settings (Partially verified: a public report that it works).
- **Change during play**: `SetCosmetic(OutfitCosmeticCategory, <class>)`. It replaces whatever was in the same category (not checked in a live session).

(type-checked, v44.00)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Stands in for the prefab made in the editor from a body template (use that prefab class on your island)
hero_prefab := class(masculine_medium_outfit_template){}

# The outfit class. Only the DefaultCosmeticStyle style is read
hero_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = map{DefaultCosmeticStyle => hero_prefab}

# Where: on the character entity that has fort_cosmetic_loadout_component (or on a parent of it)
wear_outfit_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        for (Loadout : Entity.FindDescendantComponents(fort_cosmetic_loadout_component)):
            Loadout.SetCosmetic(OutfitCosmeticCategory, hero_outfit)
```

- To narrow down a problem, pass the ready-made `creative_mannequin_outfit`. If that changes the look, the cause is in your prefab or class.

### 3. Outfits made with Canvas (Official docs)
- To make your own character with AI, use Canvas. The official documentation (as of v44.10) calls Canvas "the only way" to create custom player characters that run on islands. It outputs a Skeletal Mesh, textures, Material Instances and an Entity Prefab. Select the Entity Prefab in the project settings; it can also be used with the NPC Spawner device.
- Limits: you cannot import your own mesh or apply your own materials before export, there is no facial animation, and textures are at most 2K.

### 4. Behaviour and limits (Official docs)
- You cannot add `fort_cosmetic_loadout_component` to a character yourself. Use the one a character already has (players, NPCs based on `guard_template`).
- Applying happens on the server only. Clients receive the replicated look of the character.
- Categories other than outfit, things that are not outfits, and unwearable ones (no prefab or skeletal mesh) are ignored: the look does not change and a warning is logged.
- `SetCosmetic` with the outfit already worn does not rebuild the character.
- A player's outfit is removed on respawn (the locker is unchanged). Apply it again each time to keep it. `SetCosmetic` cannot clear it, so to return to a default look apply a substitute outfit.
- The mesh is a single `mesh_component`; multi-mesh outfits are not supported. Poses are copied by bone name, so as of v44.00 only bones whose names match Fortnite bones follow, and the others stay in the reference pose. No facial animation.
- There is no event for changes (as of v44.00). NPCs that are AI pawns, such as wildlife, cannot wear outfits (a warning is logged; use spawn data that spawns them as player pawns).
- Prefabs can only be created in the editor (not declared in Verse). Each one needs the editor, the Verse class and a Verse build.
- `SetCosmetic` has no failure context. Do not call it inside an `if` condition.

### 5. Your own mesh, scope and publishing conditions (Official docs)
- To build from your own skeletal mesh, put it into the mesh component of a body-template prefab. Bones whose names match Fortnite bones receive the body proportions, so model for the same body type. New projects have **Use Skeletal Meshes as Mesh Components** on by default; turn it on first in existing projects. Intended for bipeds.
- Changing outfits does not affect the player's locker. Verse cannot read the locker contents or owned outfits. Epic outfits cannot be produced through the Verse API (only `creative_mannequin_outfit` is available), though the NPC device can set them. Read the current setting from the component's `CosmeticLoadout`.
- Not usable on islands whose character template is turned off (LEGO, Fall Guys, Rocket Racing).
- Outfits change only the appearance layer; back bling, pickaxe, emotes and wraps are not included. The Disguise device switches to Epic outfits, the Changing Booth opens the player's own locker, and Prop-O-Matic turns players into props.
- **Publishing conditions**: do not recreate Item Shop cosmetics, do not sell outfits through in-island transactions, and do not base them on real people or other people's characters. Islands that replace the player's outfit with a custom one must declare it in Game Details in the Creator Portal (even if only for some players). Such islands are not eligible for engagement payouts while that release is published. Islands published before 2026-12-02 have a grace period until 2027-03-31 ([PublishDiscoverAndPayouts](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md)). Island settings that merely hide other cosmetics, such as Hide Back Bling or Start with Pickaxe, are not affected.
- Only body bones are matched, so motion-captured facial animation has no effect on custom outfits ([MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md)).

## Anti-patterns
- Trying to add a mesh component while the template's placeholder mesh is still there.
- Forgetting `<concrete>` on the outfit class.
- Dressing NPC `guard_template` characters on an island you will publish (`@experimental` as of v44.00).

## Related
- [NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [PublishDiscoverAndPayouts](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md)
- [MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md)
- Official: [custom-fortnite-outfits](https://dev.epicgames.com/documentation/fortnite/custom-fortnite-outfits-in-fortnite), [cosmetic-loadout-components](https://dev.epicgames.com/documentation/fortnite/cosmetic-loadout-components-in-fortnite)
