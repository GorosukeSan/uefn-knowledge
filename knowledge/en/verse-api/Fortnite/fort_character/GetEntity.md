# fort_character.GetEntity

> Summary: Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
GetEntity<public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Number of components, parent, and children of the character's entity` → `ok comps=7 parentIsSim=true children=0`
- Partially verified (v44.00, in the editor): `Which movement components the character's entity has (GetComponent one by one)` → `locomotion=y sprint=y crouch=y jump=y skydive=y glide=y swim=y slide=y mantle=y hurdle=y boosted_jump=y down_but_not_out=y strafe=y`
- Partially verified (v44.00, in the editor): `Descendants of the character entity (count, local positions, components) and the number of descendants of the player` → `charIsPlayer=f charParentIsPlayer=f charKinds=[other,transform,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other] charDescendants=0 offsets: playerDescendants=16`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キャラクターの entity を返す（Scene Graph の API に渡す用）。
getentity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetEntity[]):
                Print("GetEntity で値が取れた")
            else:
                Print("GetEntity が失敗した")
```
