# progress_device_state

> Summary: Whether a [progress_based_mesh_device](../progress_based_mesh_device/README.md) is progressing, regressing or paused.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `ProgressState` to start or stop progress over time. The speed comes from the device's `ProgressRate` and `RegressRate`. If you move `CurrentProgress` yourself, leave the state on `Pause` so that the value does not drift.

```verse
# Fill while someone is there, drain otherwise
set Tank.ProgressState =
    if (ChargeArea.GetAgentsInVolume().Length > 0):
        progress_device_state.Progress
    else:
        progress_device_state.Regress
```

It is an `<open>` enum, so values may be added later. Include a `_` branch when you use `case`.

## Declaration
```verse
# The state of a progress_based_mesh_device.
progress_device_state<public> := enum<open>:
    # This device is currently progressing, and will increase its 'CurrentProgress' by its 'ProgressRate'.
    Progress
    # This device is currently regressing, and will decrease its 'CurrentProgress' by its 'RegressRate'.
    Regress
    # This device is currently paused. It will not progress or regress automatically.
    Pause
```

## Values
| Value | Meaning |
| --- | --- |
| `Progress` | Rises toward the target at `ProgressRate`. |
| `Regress` | Falls toward 0 at `RegressRate`. |
| `Pause` | Does not move by itself. |
