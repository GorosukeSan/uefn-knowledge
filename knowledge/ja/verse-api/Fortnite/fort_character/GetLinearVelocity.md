# fort_character.GetLinearVelocity

> 要約: `fort_character` の線形速度をメートル/秒で返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns a ‘fort_character’s linear velocity in meters/second.
GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `立って止まっているときの GetLinearVelocity` → `standing=(L=0.000000,U=0.000000,F=0.000000)`
