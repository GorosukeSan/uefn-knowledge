# enableable.IsEnabled

> 要約: 有効なら成功、無効なら失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Succeeds if the object is enabled, fails if it’s disabled.
IsEnabled<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `enableable として持った basic_interactable_component の既定` → `default=on`

## 例
```verse
using { /Verse.org/Simulation }

Report(Target:enableable):void =
    if (Target.IsEnabled[]):
        Print("enabled")
    else:
        Print("disabled")
```
