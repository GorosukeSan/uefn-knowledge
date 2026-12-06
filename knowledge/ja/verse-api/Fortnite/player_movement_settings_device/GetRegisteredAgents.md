# player_movement_settings_device.GetRegisteredAgents

> 要約: このデバイスに登録されているプレイヤーの`agent`を配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the player agents registered to this device.
GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
