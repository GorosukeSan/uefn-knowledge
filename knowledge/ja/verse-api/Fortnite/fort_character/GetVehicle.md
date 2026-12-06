# fort_character.GetVehicle

> 要約: `InCharacter` の `fort_vehicle` を返す。`fort_vehicle` に関連付いていなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the `fort_vehicle` for `InCharacter`.
# Fails if `InCharacter` is not associated with a `fort_vehicle`.
(InCharacter:fort_character).GetVehicle<native><public>()<transacts><decides>:fort_vehicle
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `fort_character` の値に対して `X.GetVehicle(...)` と呼ぶ
