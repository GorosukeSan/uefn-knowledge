# fort_projectile_component.HandleCollision

> 要約: 衝突が起きたことを`projectile_impact_result`でコンポーネントに伝える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Method to tell the component a collision happened
HandleCollision<native><public>(Result:projectile_impact_result):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnImpactEvent を購読 → HandleCollision(位置・法線を入れた値) → イベントの中身 → LifetimeAfterStop 0.5 秒後に消えるか` → `events=1/1 last=(L=1.000000,U=2.000000,F=3.000000) hit=none inScene=1->1`
