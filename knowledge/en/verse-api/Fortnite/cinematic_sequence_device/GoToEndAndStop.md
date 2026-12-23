# cinematic_sequence_device.GoToEndAndStop

> Summary: Go to the end and stop the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Go to the end and stop the sequence.
GoToEndAndStop<public>():void = external {}

# Go to the end and stop the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
GoToEndAndStop<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GoToEndAndStop → position and StoppedEvent` → `length=0.000000 time=NaN frame=0 rate=1.000000 stoppedEvents=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスを終端へ移動して停止する。`Agent` を指定するオーバーロードもある。
gotoendandstop_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GoToEndAndStop()
```
