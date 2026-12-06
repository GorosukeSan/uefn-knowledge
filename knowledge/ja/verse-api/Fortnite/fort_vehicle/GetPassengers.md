# fort_vehicle.GetPassengers

> 要約: 乗り物に乗っている`fort_character`を配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}
GetPassengers<public>()<transacts>:[]fort_character = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}`: 非推奨

## 注意点
- 非推奨：`GetOccupants`を使う。`fort_character`が必要なら`Agent.GetFortCharacter[]`で変換する。
