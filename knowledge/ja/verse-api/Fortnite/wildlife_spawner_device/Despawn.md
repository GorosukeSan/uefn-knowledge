# wildlife_spawner_device.Despawn

> 要約: 野生動物を消す（渡した agent が倒したことになる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife.
Despawn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → EliminatedEvent を購読して Despawn(P)` → `byPlayer agents=1->0 eliminatedEvents=1`
