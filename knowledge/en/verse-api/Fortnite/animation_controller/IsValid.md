# animation_controller.IsValid

> Summary: Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Dispose` or through any external system.)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Dispose` or through any external system.)
IsValid<native><public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Unverified, in the editor (v44.00): it stopped while running `While moving, TeleportTo elsewhere → the result and state of AwaitNextKeyframe → restore` (possibly a runtime error)
- Partially verified (v44.00, in the editor): `animation_controller of a prop: GetState → Play with nothing set → SetAnimation (up 300cm in 1 second, then forward 200cm in the next 1 second, OneShot) → Play → AwaitNextKeyframe → position → to the end` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- Partially verified (v44.00, in the editor): `While moving, TeleportTo elsewhere → the result and state of AwaitNextKeyframe → restore` → `valid=1 teleport=1 await=no return in 5s state=Playing valid=1`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# この `animation_controller` の対象がまだ有効なら成功する（`<decides>`）。
isvalid_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            if (Controller.IsValid[]):
                Print("IsValid が成功した")
            else:
                Print("IsValid が失敗した")
```
