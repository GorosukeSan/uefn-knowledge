# guard_spawner_device.SetGuardsNotHireable

> 要約: ガードを雇えないようにする。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Prevents guards from being hired.
SetGuardsNotHireable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetGuardsHireable → SetGuardsNotHireable → CanBeHired` → `canBeHired false->false`
