# fort_character.ApplyForce

> 要約: キャラクターに力を加える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Apply a force to a ‘fort_character’ with units in Newtons. Will not do anything if physics is disabled.
ApplyForce<public>(Force:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `上向き 500000 の ApplyForce → 0.1 秒後の速度` → `v0=(L=0.000000,U=0.000000,F=0.000000) v1=(L=0.000000,U=0.000000,F=0.000000)`
