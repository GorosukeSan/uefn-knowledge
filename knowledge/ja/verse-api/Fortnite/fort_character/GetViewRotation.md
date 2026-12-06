# fort_character.GetViewRotation

> 要約: カメラ（視点）の向きと位置。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the rotation where this `fort_character` is looking or aiming at.
GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `GetViewLocation とキャラクターの位置` → `viewLoc=(X=-459.000000,Y=126.000000,Z=171.000000) charLoc=(X=-245.795120,Y=3.283064,Z=102.849461)`
