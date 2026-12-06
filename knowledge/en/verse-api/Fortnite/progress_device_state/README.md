# progress_device_state

> Summary: The state of a progress_based_mesh_device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The state of a progress_based_mesh_device.
progress_device_state<public> := enum<open>:
```

## Values
```verse
Progress  # This device is currently progressing, and will increase its 'CurrentProgress' by its 'ProgressRate'.
Regress  # This device is currently regressing, and will decrease its 'CurrentProgress' by its 'RegressRate'.
Pause  # This device is currently paused. It will not progress or regress automatically.
```
