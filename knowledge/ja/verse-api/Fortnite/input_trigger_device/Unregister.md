# input_trigger_device.Unregister

> 要約: `Agent`を登録プレイヤーのリストから外す。登録プレイヤーが条件を満たすかは*Registered Player Behavior*で決まる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes `Agent` from the registered player list.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
Unregister<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
