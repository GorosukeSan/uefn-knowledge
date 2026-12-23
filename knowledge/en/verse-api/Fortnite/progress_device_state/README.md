# progress_device_state

> Summary: The state of a progress_based_mesh_device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
