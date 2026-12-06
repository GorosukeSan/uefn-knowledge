# perception_trigger_device.GetLookingAtDeviceAgents

> 要約: このデバイスを見ている`agent`を配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an array of agents that are currently of the class defined by this device.
GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
