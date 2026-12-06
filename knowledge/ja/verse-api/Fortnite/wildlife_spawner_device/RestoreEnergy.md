# wildlife_spawner_device.RestoreEnergy

> 要約: agent が乗っている野生動物のエネルギーを戻す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*.
RestoreEnergy<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → RestoreEnergy(P)（乗っていない）` → `no error`
