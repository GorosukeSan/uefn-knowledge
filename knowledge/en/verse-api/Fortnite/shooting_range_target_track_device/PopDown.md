# shooting_range_target_track_device.PopDown

> Summary: Causes the target attached to the track to transition from standing upright (active) to lying flat (inactive)
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Causes the target attached to the track to transition from standing upright (active) to lying flat (inactive)
PopDown<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PopUp → subscribe to the event and PopDown` → `popUp=0 popDown=1`
