# fort_character.GetEntity

> Summary: Returns the entity of the character's body. Scene Graph features start here: changing run speed or jumping, or attaching a light or marker to the body.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
GetEntity<public>()<transacts><decides>:entity
```

## How to use it
The body's entity already has a component for each kind of movement, such as running, crouching, jumping and swimming. Take one out to change its values, or stop it with `Disable`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# An area where nobody can jump
no_jump_zone_device := class(creative_device):
    @editable
    Zone:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Zone.AgentEntersEvent.Subscribe(OnEnter)
        Zone.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        if (Jump := GetJump[Agent]):
            Jump.Disable()

    OnExit(Agent:agent):void =
        if (Jump := GetJump[Agent]):
            Jump.Enable()

    # Do not keep the component; take it from the current body each time
    GetJump(Agent:agent)<transacts><decides>:fort_jump_component =
        Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_jump_component]
```

Whether the body, the entity or the component is missing, the answer is the same "do nothing", so `GetJump` chains them in one line.

## Do not keep it
After a respawn `GetEntity[]` returns a different entity (v44.10). Tags, children and components attached to the old body are not carried over. Touching an old entity you stored does not reach the current body, so get it again every time.

Reattach decorations after each respawn. For a mark that must survive, put a tag on the `player` instead of the body.

## Attaching to the player shows nothing
A `player` is an entity too, but it is separate from the body and is not its parent. Components and child entities added to a `player` silently do not attach. Put anything visible on the body's entity ([attaching things to a person](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

## Related
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_jump_component](../fort_jump_component/README.md)
- [List of movement components](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
