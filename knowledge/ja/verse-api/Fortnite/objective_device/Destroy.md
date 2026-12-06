# objective_device.Destroy

> 要約: 目標アイテムを破壊する。アイテムの表示状態や体力に関係なく行われる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the objective item. This is done regardless of the visibility or health of the item.
Destroy<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DestroyedEvent を購読して Destroy(P) → GetHealth` → `destroyedEvents=1 health=0.000000`
