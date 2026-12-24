# interactable_component.Start

> Summary: Starts the interaction for a person from code. Use it to run the same flow without that person pressing the key, for example when another button should also open the door.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A remote button. Pressing it also triggers Target for the same person
remote_button_component<public> := class<final_super>(component):
    @editable
    Target<public>:?interactable_component = false

    OnSimulate<override>()<suspends>:void =
        if:
            Button := Entity.GetComponent[interactable_component]
            RemoteTarget := Target?
        then:
            loop:
                Agent := Button.SucceededEvent.Await()
                if (RemoteTarget.Start[Agent]):
                    Print("remote: started")
                else:
                    Print("remote: this person cannot use it now")
```

It fails for someone who does not pass `CanInteract` and while the component is disabled. There is no need to check beforehand; branch on the failure of `Start[]`.

## Behavior and notes
Called from code, it does not wait for the hold time, even on a [basic_interactable_component](../basic_interactable_component/README.md) that has one. In v44.00, with a two-second hold configured, both `StartedEvent` and `SucceededEvent` arrived at once.

It is therefore no use when you want to show the hold. In that case the player has to do it.

It is `<transacts>`, so if a later line in the same condition fails, the start is undone as well.

## Declaration
```verse
# Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
Start<final><public>(Agent:agent)<transacts><decides>:void = external {}
```
