# possessable_component

> Summary: A component that character entities have from the start. Read `Agent` to learn which `agent` is controlling the character.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Collisions and volumes hand you the `entity` of a character. When you need to know who it was, that is, to get from the `entity` back to an `agent` or `player`, go through this component.

You do not add it yourself. Get it with `Entity.GetComponent[possessable_component]` and read it.

## How to use it
This component finds out who entered the mesh of a zone.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put this on the same entity as the mesh of the zone
entrance_check_component<public> := class<final_super>(component):

    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscription = option{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?):
            if (player[Agent]):
                Print("A player entered")
            else:
                Print("An NPC entered")
```

The conditions narrow it down in three steps. No component means it is neither a player nor an NPC, an empty `Agent?` means nobody controls it, and a failing `player[Agent]` means it is an NPC.

For the other direction, from a `player` to the `entity`, write `Player.GetFortCharacter[].GetEntity[]`.

## Behavior and notes
- The `entity` of a `player` and that of the character are separate and not parent and child. Walking up from the character never reaches the `player`, so use this component ([entities of a player](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).
- From a child `entity` attached to a character, search upward with `FindAncestorComponents(possessable_component)`.
- `Agent` is read-only. You cannot assign it in Verse to put someone else in control.

## Declaration
```verse
# Marks an entity that can be possessed by an agent.
possessable_component<native><public> := class<final_super><epic_internal>(component):
    # Which agent is this entity currently possessed by.
    var<private> Agent<native><final><public>:?agent = external {}

    OnEndSimulation<override>():void = external {}
```

## Related
- [Detecting who enters and leaves a zone](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
