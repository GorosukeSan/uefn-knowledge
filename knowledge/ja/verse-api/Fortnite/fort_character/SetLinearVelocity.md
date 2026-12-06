# fort_character.SetLinearVelocity

> 要約: `fort_character` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `上向き 1500 を SetLinearVelocity → 0.05 秒後の GetLinearVelocity と高さ` → `velUpAfter0.05=0.000000 roseAfter0.35=0.000000`

## 注意点
- 物理が無効なら効果なし
