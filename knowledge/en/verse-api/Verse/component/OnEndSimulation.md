# component.OnEndSimulation

> Summary: Called when the component stops running. Cancel the subscriptions you started in `OnBeginSimulation` and remove what you created.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Playspaces }

# Shows one light for each player who has joined
player_lights_component<public> := class<final_super>(component):
    @editable
    SpacingCentimeters:float = 100.0

    var Lights<private>:[]entity = array{}
    var JoinSubscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # First handle players who are already here, then wait for new ones
            for (Player : Playspace.GetPlayers()):
                OnJoined(Player)
            Subscription := Playspace.PlayerAddedEvent().Subscribe(OnJoined)
            set JoinSubscription = option{Subscription}

    OnEndSimulation<override>():void =
        if (Subscription := JoinSubscription?):
            Subscription.Cancel()
        set JoinSubscription = false
        for (Light : Lights):
            Light.RemoveFromParent()
        set Lights = array{}
        (super:)OnEndSimulation()

    OnJoined(Player:player):void =
        NewLight := entity{}
        NewLight.AddComponents(array{sphere_light_component{Entity := NewLight}})
        Entity.AddEntities(array{NewLight})
        Offset := transform{Translation := vector3{Left := Lights.Length * SpacingCentimeters}}
        NewLight.SetLocalTransform(Offset)
        set Lights += array{NewLight}
```

`(super:)OnEndSimulation()` comes last. It mirrors the start: finish your own cleanup, then hand over to the parent.

## Behavior and notes
It is called when the entity leaves the scene, including together with its parent, when `RemoveFromEntity()` is called, and when the experience resets. By then `OnSimulate` has already been stopped and its `defer` blocks have run (with an exception for a `defer` in the same function as a `race`; see [OnSimulate](OnSimulate.md)).

It is not called for a component that never reached `OnBeginSimulation`. If the component may be removed before that and creates something in `OnAddedToScene`, put the cleanup in `OnRemovingFromScene`.

If you subscribed to something on another entity or a device and do not cancel, your function may keep being called after the component is gone ([Managing the cancelable from Subscribe](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)).

## Declaration
```verse
# Called when the component ends simulation within the scene.
# * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
# * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
# * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
# * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
OnEndSimulation<native><native_callable><protected>():void
```
