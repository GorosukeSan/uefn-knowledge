# player_movement_settings_device.RemoveFrom

> 要約: 移動設定を`Agent`から外す。`Agent`にその設定が適用されていない場合は失敗する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the movement settings from the provided agent.
# Fails if the provided agent doesn't have the movement settings applied.
RemoveFrom<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
