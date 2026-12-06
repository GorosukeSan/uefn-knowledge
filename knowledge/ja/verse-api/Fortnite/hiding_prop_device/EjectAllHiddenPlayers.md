# hiding_prop_device.EjectAllHiddenPlayers

> 要約: この隠れ場所に隠れているすべてのプレイヤーを追い出し、追い出した`[]player`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Eject all players hiding in this hiding prop.
# Returns an array of all players that were ejected.
EjectAllHiddenPlayers<public>():[]player = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
