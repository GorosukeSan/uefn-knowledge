# input_evaluation_phase

> Summary: The phase of an input_action's evaluation lifecycle. Each input action progresses through these phases from BeginDetect to EndDetect. The names match the events on input_events:  /-----------<-------\ BeginDetect -> DetectionOngoing -> TriggerActivation -> EndDetect /\                         /\                                            / \---------------------> CancelActivation ----------------------/
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input`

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
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Values
```verse
BeginDetect  # Detection has started - e.g. a required key was just pressed. Always fires once at the start of every lifecycle, regardless of whether the action ultimately triggers or is canceled.
DetectionOngoing  # Detection is in progress - fires every tick between BeginDetect and either TriggerActivation or CancelActivation. Useful for input that requires a hold duration or continuous sampling.
TriggerActivation  # The input met all required conditions and successfully fired. This is the phase to bind to for most activation logic, such as Jump on press.
CancelActivation  # The input was canceled before it could complete evaluation - e.g. a key was released before a Press and Hold time threshold was met.
EndDetect  # Detection has finished. Always fires as the terminal phase of a lifecycle, paired with the original BeginDetect.
```

## Behavior in the editor
(Unverified)
