# fort_template_ability_effect_component

> Summary: fort_template_ability_effect_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability_effect_component<native><public> := class(ability_effect_component):
    OnBeginUse<override><native><final>()<transacts>:void

    OnEndUse<override><native><final>(Reason:?cancel_reason)<transacts>:void

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginUse](OnBeginUse.md) |  |
| [OnEndUse](OnEndUse.md) |  |
| [CanCancel](CanCancel.md) |  |
| [OnReceive](OnReceive.md) |  |
