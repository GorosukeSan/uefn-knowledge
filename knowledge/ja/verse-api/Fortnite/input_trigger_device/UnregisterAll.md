# input_trigger_device.UnregisterAll

> 要約: 登録プレイヤーのリストを空にする。登録プレイヤーが条件を満たすかは*Registered Player Behavior*で決まる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Clears the list of registered players.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
UnregisterAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
