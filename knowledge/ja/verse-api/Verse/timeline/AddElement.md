# timeline.AddElement

> 要約: Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
# Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
AddElement<native><final><public>(Element:timeline_element)<transacts><decides>:cancelable
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
（未検証）
