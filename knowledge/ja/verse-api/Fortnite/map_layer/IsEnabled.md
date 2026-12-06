# map_layer.IsEnabled

> 要約: Succeeds if this layer is enabled. Fails if it is disabled.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
# Succeeds if this layer is enabled. Fails if it is disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
（未検証）
