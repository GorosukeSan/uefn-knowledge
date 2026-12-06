# fort_projectile_component.HandleCollision

> 要約: 衝突が起きたことを`projectile_impact_result`でコンポーネントに伝える。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Method to tell the component a collision happened
HandleCollision<native><public>(Result:projectile_impact_result):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
