# telekineticon_component.Drop

> 要約: 掴んでいるオブジェクトがあれば手放す。何も掴んでいなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# If the item has a grabbed object, drop it. Fails if no object is being grabbed.
(/Fortnite.com/Items/telekineticon_component:)Drop<native><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
