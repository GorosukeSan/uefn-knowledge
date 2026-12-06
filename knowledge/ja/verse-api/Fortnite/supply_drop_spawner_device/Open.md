# supply_drop_spawner_device.Open

> 要約: ロック状態にかかわらず、サプライクレートを開く。`Agent` が開く操作のインスティゲーターになる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
Open<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
