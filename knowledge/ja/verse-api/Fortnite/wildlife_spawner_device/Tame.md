# wildlife_spawner_device.Tame

> 要約: 野生動物を agent の仲間にする（TamedEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Tames wildlife, making them AI partners of `Agent`.
Tame<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → TamedEvent を購読して Tame(P)` → `tamedEvents=1`
