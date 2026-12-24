# Verse API reference

> Summary: Pages for looking up the types and functions of the UEFN Verse API (`/Fortnite.com`, `/UnrealEngine.com`, `/Verse.org`): what each is for, its declaration (digest), and results and notes from running it in UEFN.
> Applies to: UEFN v44.10

## How to find things
- Search by function or type name (e.g. `GetComponent`, `weak_map`, `TeleportTo`). In the search page you can narrow to the "verse-api" category.
- Browse by package: [Fortnite](Fortnite/README.md) (`/Fortnite.com`), [UnrealEngine](UnrealEngine/README.md) (`/UnrealEngine.com`), [Verse](Verse/README.md) (`/Verse.org`).
- To see what changed between versions, use the [change history](Changes.md).
- Types and functions without a page of their own are listed by name in the package lists.
- For "how do I build this" and "why does this not work", read the know-how pages first ([uefn](../uefn/01_VerseLanguage/_Index.md)). This reference is for checking the facts about one API.

## Common APIs
The types used most in the samples and articles, by task. Each page explains when to use it, how to choose, the order of calls and what to watch for.

| Task | Pages |
|---|---|
| Build, find and move objects | [entity](Verse/entity/README.md), [component](Verse/component/README.md), [transform](Verse/transform/README.md), [vector3](Verse/vector3/README.md), [rotation](Verse/rotation/README.md), [mesh_component](Verse/mesh_component/README.md), [keyframed_movement_component](Verse/keyframed_movement_component/README.md) |
| Players and characters | [Characters](Fortnite/Characters/README.md), [fort_character](Fortnite/fort_character/README.md), [player](Verse/player/README.md), [agent](Verse/agent/README.md), [Playspaces](Fortnite/Playspaces/README.md), [fort_playspace](Fortnite/fort_playspace/README.md), [fort_round_manager](Fortnite/fort_round_manager/README.md), [fort_team_collection](Fortnite/fort_team_collection/README.md) |
| Wait, notify and stop | [event](Verse/event/README.md), [scene_event](Verse/scene_event/README.md), [listenable](Verse/listenable/README.md), [awaitable](Verse/awaitable/README.md), [cancelable](Verse/cancelable/README.md), [task](Verse/task/README.md), [timer](Verse/timer/README.md) |
| Interaction and input | [interactable_component](Verse/interactable_component/README.md), [basic_interactable_component](Verse/basic_interactable_component/README.md), [input_action](Verse/input_action/README.md), [player_input](Verse/player_input/README.md) |
| UI | [player_ui](UnrealEngine/player_ui/README.md), [canvas](UnrealEngine/canvas/README.md), [canvas_slot](UnrealEngine/canvas_slot/README.md), [text_block](Fortnite/text_block/README.md), [color_block](UnrealEngine/color_block/README.md), [stack_box](UnrealEngine/stack_box/README.md), [overlay](UnrealEngine/overlay/README.md) |
| Devices | [creative_device](Fortnite/creative_device/README.md), [button_device](Fortnite/button_device/README.md), [trigger_device](Fortnite/trigger_device/README.md), [hud_message_device](Fortnite/hud_message_device/README.md), [item_granter_device](Fortnite/item_granter_device/README.md), [timer_device](Fortnite/timer_device/README.md), [teleporter_device](Fortnite/teleporter_device/README.md), [barrier_device](Fortnite/barrier_device/README.md) |
| Settings, tags and random | [editable](Verse/editable/README.md), [tag](Verse/tag/README.md), [Random](Verse/Random/README.md) |

## How to read a page
- **When to use it / How to use it**: what it is for, how to choose between similar types, and the order of calls. The most used types have been rewritten as prose first.
- **Behavior and notes / Behavior in the editor**: results from running it in UEFN. `v44.00` and so on is the version it ran on. Newer versions may behave differently.
- **Declaration**: taken as is from the v44.10 digest (the API declarations Epic publishes). The comments are Epic's descriptions.
- **Properties (from the declaration)**: what follows from the specifiers (`<decides>`, `<transacts>`, `<suspends>` …): where it can be called from, and whether it can fail.
- Functions that need only a sentence or two are in the table on the page of their type. A function has its own page when there is more to say.
