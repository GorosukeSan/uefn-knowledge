# creative_prop.SetLinearVelocity

> 要約: `creative_prop` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<native><public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 物理が無効なら効果なし
