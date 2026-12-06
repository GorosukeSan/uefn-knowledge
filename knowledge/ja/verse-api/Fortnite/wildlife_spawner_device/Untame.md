# wildlife_spawner_device.Untame

> 要約: agent の仲間になっている野生動物を野生に戻す（UntamedEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Untames any tamed wildlife that belong to `Agent`.
Untame<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Tame(P) → UntamedEvent を購読して Untame(P)` → `untamedEvents=1`
