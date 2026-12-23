# Brand islands (islands built with brand assets): starting, switching and publishing

> Summary: how to start an island that uses assets from a brand partnered with Epic (Creative and UEFN), add a brand to an existing island, change brands (Switch Brand), the publishing requirements and the effect on engagement payout. Includes how to spawn characters on Star Wars islands. Conditions and day counts are from the official documentation (checked 2026-12-17).
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- Adding a brand changes the publishing rules and the engagement payout scheme. Switching is also time-limited. If you assume you can simply remove it later, you can be locked in for 30 days.

## Solution

### 1. Starting
- Creative: pick an island from the brand tab under Create New in the console. Brand assets appear in the Content menu in a category per brand.
- UEFN: in the Project Browser use **Island Templates** (pick a starter island and choose a brand in the Brand Selection dropdown) or **Brand Templates**. Assets are in a Content Browser folder named after the brand. Some brand assets and templates are UEFN-only.
- Adding to an existing project: open Add Branded Content from **Project > Change Brand** (or Branded Content in the Content Browser right-click menu). Each brand links to its description, brand rules and developer rules. Confirming closes and reopens the project, and **all live edit sessions are disconnected**. After reopening, run Validate Project from Sync in the ⋮ menu of Launch Session.
- Restricted brands (lock icon) can only be added by members of the developer program who have signed the **IP Partner Licensing Agreement**. Brands you cannot use are not listed.
- Publishing has the same requirement. Some brands (Star Wars) also require you to accept additional terms in the portal. A brand island appears in the brand's section of Discover (a Game Collections row). Age rating (IARC) assumes an all-ages rating.

### 2. Switching brands and switching back (Switch Brand)
- Requirements: developer program membership, a signed IP Partner Licensing Agreement, an island made in UEFN that you own, and compliance with the brand rules at review.
- Steps: save (only saved content is checked) → open Switch Brand from Project > Change Brand → pick the target → delete the assets marked **Not allowed by [brand]**, save and press Refresh → when it says **No conflicts found**, press Switch Brand → after reopening, delete leftovers of the previous brand and run Validate Project.
- **For 30 days after you publish the switched island, you can only publish it as that brand.** You can switch back or move to another brand only after the 30 days. Epic may disable this feature at any time.
- LEGO and Fall Guys need manual work. Delete `IslandSettings0` in the Outliner, add the Device Experience Settings Lime blueprint for LEGO or IslandSettingsFallGuys for Fall Guys, then save and validate.
- Returning to a standard island: choose Fortnite as the target, clear conflicts, switch, add the normal `IslandSettings` blueprint and validate.
- **Rocket Racing**: not supported as a brand island since Fortnite 42.30. An existing island shows Fortnite in Brand Selection, so switch to another brand first and then back to Fortnite. Delete the Rocket Racing IslandSettings actor and add the standard `IslandSettings`. The boost, EMP volume, track and vehicle spawner devices keep working.
- Payout: from the publish date the brand payout scheme applies. On the day of the switch, the scheme of the side that accounts for most of that day (total minutes) is used.
- Review: after switching, the island, including links and metadata, is reviewed under the rules of the new brand. If you submit while review or publishing is pending, the last published version stays in Discover until the hold is cleared.

### 3. Star Wars islands
- Templates: the Learning and Environment starter islands are UEFN-only. The grid starter islands exist in both Creative and UEFN. Flat Grid and Flat Grid XL are in the Star Wars section of Brand Templates. There are four Environments: Hoth, Nevarro, Space and Tatooine.
- Spawning characters: in the Character device, NPC Spawner or Guard Spawner, choose a character from **Character Cosmetic** in Details. For the NPC Spawner, assign it with the **Character Cosmetic NPC Modifier** of the character definition. Assets are under Star Wars Content > Characters. Used with the Guard Spawner, they speak context-appropriate lines. There are more than 100 citizen characters, also usable as Disguise device transformations.
- The Hero device turns a player into a specific character with gear and abilities ([ClassicDeviceBehaviorNotes](ClassicDeviceBehaviorNotes.md), section 5).
- Vehicles and turrets (Content > Devices > Vehicle) use the standard vehicle and device mechanics. The **rideable Tauntaun** works by placing the prepared definition; to change behaviour or looks, create an NPC character definition in UEFN and apply modifiers. Llamataun (a hiding prop), music (one device per track) and more than 230 sound effects are UEFN-only assets.
- Items: Mandalorian jetpack (weapons and healing usable in the air), an upgraded version (hover and fast-flight modes, lands automatically when out of fuel), thermal imploder (thrown, delayed explosion, damages and knocks back structures), disguise kit (50+ looks, cancelled by attacking or taking damage), air strike. Give them with Item Granter, Item Placer, chests and so on.
- Follow the brand rules when using music and sound effects.

## Anti-patterns
- Adding a brand just to try it (confirming reopens the project and cuts live edit; publishing after switching locks the brand for 30 days).
- Not saving before switching (only saved content is checked).
- Switching LEGO, Fall Guys or Rocket Racing islands with the normal steps only (the settings blueprint must be replaced).

## Related
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md) (publishing and revenue)
- Official documentation (checked 2026-12-17): [Accessing brand content](https://dev.epicgames.com/documentation/fortnite/accessing-brand-content-in-fortnite), [Converting your island into a brand island](https://dev.epicgames.com/documentation/fortnite/converting-your-island-into-a-brand-island-in-fortnite), [Working with Star Wars islands](https://dev.epicgames.com/documentation/fortnite/working-with-star-wars-islands-in-fortnite)
