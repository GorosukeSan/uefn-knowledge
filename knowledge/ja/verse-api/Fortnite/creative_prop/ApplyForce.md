# creative_prop.ApplyForce

> 要約: `creative_prop` に力（単位は N）を加える。物理が無効なら何も起こらない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply a force to a ‘creative_prop’ with units in Newtons. Will not do anything if physics is disabled.
ApplyForce<native><public>(Force:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 物理が無効なら効果なし
