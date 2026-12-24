# interactable_component.CanInteract

> Summary: Succeeds if the person can interact right now. Override it in a derived class to add conditions such as "only with the key" or "once per person".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Use it in place of interactable_component. Each person can claim once
gift_interactable_component<public> := class<final_super>(interactable_component):
    var ClaimedBy<private>:[agent]logic = map{}

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        # Pass the parent's check first (disabled and so on)
        (super:)CanInteract[Agent]
        not ClaimedBy[Agent]

    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := SucceededEvent.Await()
            if (set ClaimedBy[Agent] = true):
                Print("gift claimed")
```

The body of a `<decides>` function succeeds only if every line succeeds, so you can add conditions line by line without wrapping them in `if`.

Do not leave out `(super:)CanInteract[Agent]`. The parent is what checks whether the component is disabled or on cooldown. Without it, something you disabled can still be used.

## Behavior and notes
If you refuse here, the interaction never starts. If you check the condition only after `SucceededEvent`, it looks as though the interaction worked but nothing happened. It is friendlier to refuse before it starts.

On [basic_interactable_component](../basic_interactable_component/README.md) it also fails during the shared cooldown and during that person's own cooldown (v44.00).

It is `<reads>`, so you cannot change variables here. Record that someone has used it where you receive `SucceededEvent`, as in the sample.

## Declaration
```verse
# Returns whether the specified agent can interact.
CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void
```

## Related
- [A door only the key holder can open](../../../uefn/06_Samples/KeyAndDoor.md)
