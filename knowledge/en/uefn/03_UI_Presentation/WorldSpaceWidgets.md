# World-space widgets (3D UMG, per-player display)

> Summary: Key points for showing speech bubbles, signs and name tags in the world with UMG, especially when showing them to specific players only. `<WBP name>_entity` is tiny at scale 1, call `SetPresentableToPlayers` before adding to the parent, burn in fixed text per placement by splitting the WBP, and a WBP with event fields does not get an `_entity` generated.
> Applies to: UEFN v43.00 | Confidence: Partially verified (marked per item)

## Problem / Background
- The 3D entity class generated from a WBP (`<WBP name>_entity`) is tiny at scale 1.
- There is an observation that calling per-player display (`SetPresentableToPlayers`) after `AddEntities` made it visible to everyone for one frame (the call order is Disputed; the authoritative source is 3 in [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)).
- There is an observation that `SetPresentableToPlayers` had no effect on level-placed entities.

## Solution

### 1. Decide the size with the entity's scale
- The size of 3D UMG is decided by the entity's scale (for example a speech bubble is too small at 1, and a list board is about 10). Hold the creation-time scale in an `@editable`.
- Rule of thumb: **a 1200x700 WBP is about 31 cm x 18 cm at scale 1** (the widget's bounds; about 5.0 m x 2.9 m at scale 16). **The origin is the top-right corner**, so shift the position when you want it centered (Partially verified (v43.00, editor only)).
- You can also build the speech bubble not with UMG but with a mesh (a board mesh + a generated material instance) ([MaterialParametersFromVerse](MaterialParametersFromVerse.md)).

### 2. For per-player display, make "create -> SetPresentableToPlayers -> AddEntities" the default
- Create the entity at runtime per audience, and make it the default to call `SetPresentableToPlayers(option{array{Player}})` **before adding to the parent**.
- Call order (Disputed): "calling it afterward makes it visible to everyone for one frame" is a single observation, and several implementations call it after `AddEntities`. Calling it before is the safe side, so when in doubt, call it before. The basis, the details of the disagreement, the meaning of the argument and the effect specifiers are authoritative in 3 of [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md).
- It has no effect specifier (no_rollback equivalent), so do not call it inside an `if` condition or a `<transacts>` function (6 in [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)).
- If it must also be shown to late joiners, always pass the target list explicitly rather than `false` (everyone).

```verse
# fragment
ShowSignFor(Player:player, Parent:entity):void =
    Sign := info_sign_entity{}                            # <WBP name>_entity generated from the WBP
    Sign.SetPresentableToPlayers(option{array{Player}})   # an extension function on entity. Call before adding to the parent
    Parent.AddEntities(array{Sign})
```
- The caller is wherever the audience is decided, such as an event handler or `OnBeginSimulation`. `info_sign_entity` is a type generated from a WBP, so it cannot be type-checked and stays a fragment.

#### How to write it per audience (fragments)
```verse
# fragment: calling it before adding to the parent is common to all. Only the argument changes
Sign.SetPresentableToPlayers(option{array{Player}})   # one player only
Sign.SetPresentableToPlayers(option{Players})          # several players (Players:[]player). To also show it to late joiners, rebuild the target list on each join and pass it
Sign.SetPresentableToPlayers(false)                    # everyone
```
- One player: a display just for that player (a nameplate, personal guidance). Several players: a team and the like. Everyone: pass `false`. When it must be shown to late joiners, pass the target list instead of `false` (the note above).
- Call `SetPresentableToPlayers` on an **entity**, not a component (`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`, digest (v43.00)). `false` = show to everyone, empty array = show to no one.

#### Example: one sign per player, removed when they leave

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }

# Only how to build the sign is left to the subclass (MakeSign returns <WBPName>_entity)
per_player_sign_component := class<abstract><final_super>(component):
    var Signs:[player]entity = map{}

    MakeSign<protected>(Viewer:player):entity

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Viewer : Playspace.GetPlayers()):
                ShowSign(Viewer)
            Joined := Playspace.PlayerAddedEvent().Subscribe(ShowSign)
            Left := Playspace.PlayerRemovedEvent().Subscribe(HideSign)
            defer:
                Joined.Cancel()
                Left.Cancel()
            Sleep(Inf)

    ShowSign(Viewer:player):void =
        if (not Signs[Viewer]):
            Sign := MakeSign(Viewer)
            # Decide who sees it before adding it to the parent
            Sign.SetPresentableToPlayers(option{array{Viewer}})
            Entity.AddEntities(array{Sign})
            if (set Signs[Viewer] = Sign) {}

    HideSign(Viewer:player):void =
        if (Sign := Signs[Viewer]):
            Sign.RemoveFromParent()
        var Rest:[player]entity = map{}
        for (Key -> Sign : Signs, Key <> Viewer):
            if (set Rest[Key] = Sign) {}
        set Signs = Rest
```

Once you know which WBP to use, subclass this and return `<WBPName>_entity{}` from `MakeSign`. It creates one sign for each player already present and each one who joins, and sets the audience before adding it to the parent. When a player leaves, their sign is removed and dropped from the map.

### 3. The problem that it has no effect on level-placed entities (Unverified (it may have changed in v43 or later))
- In observations up to v42, `SetPresentableToPlayers` had no effect on level-placed entities and worked only on entities added at runtime with `AddEntities`. For that reason even hit-test meshes and VFX were created at runtime.
- v43.00 fixed inconsistencies across multiple entities (Unverified: there is no record of the source, release notes or a live session). If it now works on level-placed entities, the runtime-creation detour may become unnecessary.

### 4. Billboards
- Unlike UE5's Widget Component (the same look and orientation for everyone), a per-player entity lets you control orientation individually.
- Horizontal billboard: drop the vertical component of the direction vector toward the camera (player), build a rotation with `MakeShortestRotationBetween`, and set it every frame. No code sample is included (it uses `<WBP name>_entity` so it cannot be type-checked, and how to get the direction vector varies by case).

### 4b. When a Verse field does not appear in the generated class
- The procedure is consolidated into 7b of [UMGVerseFieldBinding](UMGVerseFieldBinding.md) (open the WBP in the asset editor, then Compile -> save -> BuildAll). The observation in 7b is that, in a v43.00 live session, the field appeared with that procedure (Partially verified (v43.00, live session only)).

### 5. If only the text differs per placement, split the WBP and burn the text in
- For something like a sign where "only the fixed text and color differ per placement", do not write to the WBP's Verse fields from Verse. Make one base WBP with the Verse fields and View Bindings removed, duplicate it, and set the TextBlock's Text and color directly on the WBP side. Place each sign entity with its own `<WBP name>_entity`.
- Reason: in v43.00, Verse fields given to a WBP in order to write to them from Verse disappeared from the generated classes (both `<WBP name>` and `<WBP name>_entity`) after reopening the project, and the code that writes to them gave 3506 (Unknown member). Compiling the WBP, saving, `EditVerseField`, `AddVerseField` and reopening all failed to restore it (Partially verified (v43.00, editor only). 8 in [UMGVerseFieldBinding](UMGVerseFieldBinding.md)). This record does not mention a step of opening the WBP in the asset editor. The procedure of opening and then Compile -> save -> BuildAll is a separate observation in 7b. If you try the 7b procedure first, burning the text in is not required (Unverified: the burn-in approach and the 7b procedure were not compared for stability).
- An entity of a WBP's `_entity` class has no way to write text in the editor (it appears neither in EntityToolset's component properties nor in ObjectToolset; Partially verified (v43.00, editor only)). Message-type field defaults also cannot be set from MCP. On this point too, it is easier to keep the text on the WBP side.
- For displays whose text must change at runtime (score, remaining time and so on), first consider 2D UI (player_ui) or a mesh plus material ([MaterialParametersFromVerse](MaterialParametersFromVerse.md)).
- The burned-in 3D UMG sign showed even its text during play (Partially verified (v43.00, live session only)). However, a long title was cut off at the right edge, and the body text below the 3rd to 4th line overflowed past the sign and was cut off. Decide the text size and WBP size by checking with the longest text.
- The editor's scene capture does not show 3D UMG, so check the look during play ([05_Tooling_AIWorkflow/VisualReviewWithMcpCapture](../05_Tooling_AIWorkflow/VisualReviewWithMcpCapture.md)).

### 5b. If the build right after opening fails, do not save
- If the Verse build right after opening the project fails, entities that use those types are loaded with a placeholder type and appear with shifted position, rotation and scale. Do not save in this state. Reopening without saving restored them (Partially verified (v43.00, editor only). [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)).

### 6. Do not give it event fields
- A WBP with an event-type Verse field no longer gets an `_entity` class generated (Unverified: no record of the version or the method used to check; 7 in [UMGVerseFieldBinding](UMGVerseFieldBinding.md) says the same). Make 3D WBPs display-only. There are also widgets for which `_entity` was generated, so check the digest (see "Differences in v44.10" in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)).

## Anti-patterns
- Calling `SetPresentableToPlayers` after `AddEntities` for no reason (there is an observation that it was visible to everyone for one frame. Disputed. Calling it before causes no problem).
- Adding a button event to a 3D WBP so that the `_entity` class disappears.
- Writing fixed text per placement from Verse into a WBP's Verse fields (the fields can disappear after reopening and give 3506).

## Related
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
