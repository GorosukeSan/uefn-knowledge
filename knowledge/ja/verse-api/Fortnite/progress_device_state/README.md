# progress_device_state

> 要約: `progress_based_mesh_device` の状態を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The state of a progress_based_mesh_device.
progress_device_state<public> := enum<open>:
```

## 値
```verse
Progress  # This device is currently progressing, and will increase its 'CurrentProgress' by its 'ProgressRate'.
Regress  # This device is currently regressing, and will decrease its 'CurrentProgress' by its 'RegressRate'.
Pause  # This device is currently paused. It will not progress or regress automatically.
```
