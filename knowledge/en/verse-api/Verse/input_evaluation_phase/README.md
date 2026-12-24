# input_evaluation_phase

> Summary: Which stage one input is in between the press and the release. It arrives as `Phase` on an [input_event](../input_event/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## How to use it
An input starts with `BeginDetect` and finishes with `EndDetect`. In between comes `TriggerActivation` if it met its conditions, or `CancelActivation` if it was released too early. For inputs that take time, such as a hold, `DetectionOngoing` arrives every frame until that is decided.

Choose between them the same way as the five events on [input_events](../input_events/README.md). For one reaction per press, use `BeginDetect`; for `Jump`, `TriggerActivation` arrives twice, on the press and on the release.

(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Shows, fills and hides a hold gauge
hold_gauge_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := logic_input_event[SceneEvent]):
            case (Event.Phase):
                input_evaluation_phase.BeginDetect => Print("show")
                input_evaluation_phase.DetectionOngoing => Print("{Event.ElapsedSeconds}")
                input_evaluation_phase.TriggerActivation => Print("done")
                input_evaluation_phase.CancelActivation => Print("released early")
                input_evaluation_phase.EndDetect => Print("hide")
        false
```

## Behavior and notes
`BeginDetect` and `EndDetect` always come as a pair, whether or not the input succeeds. Put the cleanup in `EndDetect` and nothing gets left on screen.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The phase of an input_action's evaluation lifecycle. Each input action progresses through these phases from BeginDetect to EndDetect. The names match the events on input_events:
# 
# /-----------<-------\
# BeginDetect -> DetectionOngoing -> TriggerActivation -> EndDetect
# /\                         /\                                            /
# \---------------------> CancelActivation ----------------------/
input_evaluation_phase<native><public> := enum:
    # Detection has started - e.g. a required key was just pressed. Always fires once at the start of every lifecycle, regardless of whether the action ultimately triggers or is canceled.
    BeginDetect
    # Detection is in progress - fires every tick between BeginDetect and either TriggerActivation or CancelActivation. Useful for input that requires a hold duration or continuous sampling.
    DetectionOngoing
    # The input met all required conditions and successfully fired. This is the phase to bind to for most activation logic, such as Jump on press.
    TriggerActivation
    # The input was canceled before it could complete evaluation - e.g. a key was released before a Press and Hold time threshold was met.
    CancelActivation
    # Detection has finished. Always fires as the terminal phase of a lifecycle, paired with the original BeginDetect.
    EndDetect
```

## Values
| Value | Meaning |
| --- | --- |
| `BeginDetect` | The press began. Always arrives once, first |
| `DetectionOngoing` | Still being decided. Arrives every frame |
| `TriggerActivation` | The input met its conditions |
| `CancelActivation` | Released before it met them |
| `EndDetect` | Released. Always arrives last |
