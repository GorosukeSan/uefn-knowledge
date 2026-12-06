# telekineticon_component.GetHeldProp

> 要約: 現在掴んでいるオブジェクト（`creative_prop`）を返す。何も掴んでいなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the current object being grabbed. Fails if no object is being grabbed.
GetHeldProp<native><public>()<transacts><decides>:creative_prop
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
