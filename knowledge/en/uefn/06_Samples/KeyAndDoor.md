# A door only key holders can open

> Summary: Use this when only players who picked up the key can open a door, and the door closes again after a while.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Checking for the key after the interaction shows a usable prompt to players who cannot open the door.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

# One on the common parent of the key and the door. Remembers who has the key
keyring_component<public> := class<final_super>(component):
    var Holders<private>:[agent]logic = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Holders = map{}
        (super:)OnEndSimulation()

    Give<public>(Agent:agent):void =
        if (set Holders[Agent] = true) {}

    HasKey<public>(Agent:agent)<decides><reads>:void =
        Holders[Agent]?

    Forget<private>(Leaving:player):void =
        var Rest:[agent]logic = map{}
        for (Agent -> Has : Holders, Agent <> Leaving):
            if (set Rest[Agent] = Has) {}
        set Holders = Rest

# Attach to the key entity
key_component<public> := class<final_super>(basic_interactable_component):
    OnSimulate<override>()<suspends>:void =
        if:
            Parent := Entity.GetParent[]
            Keyring := Parent.GetComponent[keyring_component]
        then:
            loop:
                Agent := SucceededEvent.Await()
                Keyring.Give(Agent)

# Attach to the door entity
door_component<public> := class<final_super>(basic_interactable_component):
    @editable
    OpenHeight<public>:float = 300.0

    @editable
    OpenSeconds<public>:float = 5.0

    var MaybeKeyring<private>:?keyring_component = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Parent := Entity.GetParent[]
            Keyring := Parent.GetComponent[keyring_component]
        then:
            set MaybeKeyring = option{Keyring}

    # Agents without the key are refused here
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        MaybeKeyring?.HasKey[Agent]

    OnSimulate<override>()<suspends>:void =
        Closed := Entity.GetLocalTransform()
        Opened := transform:
            Translation := Closed.Translation + vector3{Up := OpenHeight}
            Rotation := Closed.Rotation
            Scale := Closed.Scale
        loop:
            SucceededEvent.Await()
            Entity.SetLocalTransform(Opened)
            defer:
                Entity.SetLocalTransform(Closed)
            Sleep(OpenSeconds)
```

### How it flows
1. Using the key makes the parent's `keyring_component` record that the agent has it.
2. At start, the door finds the parent's `keyring_component` and remembers it.
3. `CanInteract` decides whether the door can be used, and refuses anyone without the key.
4. On a successful interaction the door goes up, then comes back after `OpenSeconds`.

The key and the door do not know each other. Both only look at the record keeper on the parent, so adding a second key or another door is just adding entities, and cleanup for leavers lives in one place.

### Explanation
#### Keep the ownership record in neither the key nor the door
```verse
# fragment
    var Holders<private>:[agent]logic = map{}
```
If the key component held the record, the door would have to know which key. With one keeper on the parent, keys only write and doors only read. It is `private` with just `Give` and `HasKey` exposed, so the storage shape can change without touching callers. The map is keyed by `agent`, so the key survives a respawn.

#### Test the value, not whether a row exists
```verse
# fragment
    HasKey<public>(Agent:agent)<decides><reads>:void =
        Holders[Agent]?
```
This line can fail in two places: `Holders[Agent]` fails with no row, and `?` fails when the value is `false` ([logic](../../verse-language/logic.md)). Drop the `?` and it only checks for a row, so someone whose key you took away (stored `false`) would still pass.

It is `<decides>` rather than returning `logic` because the caller is `CanInteract`, itself a failable function, so it slots in as one condition line. It only reads, hence `<reads>`.

#### Add your condition after the parent's
```verse
# fragment
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        MaybeKeyring?.HasKey[Agent]
```
The body of a `<decides>` function succeeds only if every line does, so this reads as "passes the parent check and has the key" with no nested `if`. Omitting the `(super:)` line would skip the parent's own checks such as `Disable` ([CanInteract](../../verse-api/Verse/interactable_component/CanInteract.md)).

You could instead check the key after `SucceededEvent`, but then the interaction completes and nothing happens. `CanInteract` refuses before it starts.

#### A door with no keeper is a door that stays shut
```verse
# fragment
    var MaybeKeyring<private>:?keyring_component = false
```
The parent lookup happens once at start and the result is kept as an option. If nothing is found it stays empty, `MaybeKeyring?` fails, and nobody can open the door, so a placement mistake never opens it without a key. The key only needs the keeper inside `OnSimulate`, so it takes it in an `if:` and goes straight into the `loop`. A missing `Parent` or `Keyring` means the same thing, so they share one `if`.

#### Remember the closed position once, before moving
```verse
# fragment
        Closed := Entity.GetLocalTransform()
        Opened := transform:
            Translation := Closed.Translation + vector3{Up := OpenHeight}
```
"Lower from wherever it is now" can let error accumulate. Returning to the `Closed` captured at start lands in the same spot every time. Because it is a local transform, moving the parent keeps the door in place relative to it ([SetLocalTransform](../../verse-api/Verse/entity/SetLocalTransform.md)). The call sets the value directly, with no interpolation.

#### Interactions while open are not awaited
The `loop` goes wait, open, sleep, close. During `Sleep` it is not at `SucceededEvent.Await()`, so another interaction does not extend the open time. The closing line is in a `defer`, so the door is not left open if this is stopped during the `Sleep` ([defer](../../verse-language/defer.md)). To extend it, `race` the sleep against the next interaction ([race](../../verse-language/race.md)).

### How to place it
1. Create an empty entity and add `keyring_component`.
2. Make a key entity and a door entity as its direct children.
3. Add `mesh_component` and `key_component` to the key, and `mesh_component` and `door_component` to the door.
4. Set `OpenHeight` and `OpenSeconds` on the door.
5. Optionally put a text such as "You need the key" in `CannotInteractMessage`.

### Variations
#### Consume the key
Add a removal function to `keyring_component` and call it when the door opens.

```verse
# fragment (add to keyring_component)
Take<public>(Agent:agent):void =
    if (set Holders[Agent] = false) {}
```

In the door's `OnSimulate`, receive `Agent := SucceededEvent.Await()`, unwrap `MaybeKeyring?` and call `Take(Agent)`.

#### Keep the door open
Remove the `defer` block and the `Sleep`, and `Await` once instead of looping. If the `defer` stays, the door closes right after opening.

## Anti-patterns
- What happens to a player standing where the door closes is not verified in UEFN.
- Up to v43.12, `interactable_component` had bugs that made it unresponsive ([InteractableComponentFixes](../02_SceneGraphDesign/InteractableComponentFixes.md)).
- The code looks only one level up for the parent. Putting the key or door under another entity makes nothing happen.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [interactable_component API](../../verse-api/Verse/interactable_component/README.md)
- [interactable fixes and notes](../02_SceneGraphDesign/InteractableComponentFixes.md)
- [Cleanup on player leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
