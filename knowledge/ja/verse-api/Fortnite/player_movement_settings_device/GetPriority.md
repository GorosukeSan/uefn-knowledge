# player_movement_settings_device.GetPriority

> 要約: デバイスの優先度を返す。有効なデバイスのうち最も優先度が高いものが、対象の`agent`に適用される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
GetPriority<public>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
