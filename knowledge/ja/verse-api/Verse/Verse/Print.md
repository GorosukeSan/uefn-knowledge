# Verse.Print

> 要約: Print 用のログに `Message` を書き、クライアント画面に `Color` で `Duration` 秒表示する。`string` / `message` / `diagnostic` を受け取る。Duration の既定は 2.0 秒、Color の既定は `NamedColors.White`。効果は `<transacts>` で、`<computes>` の関数からは呼べない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<native><public>(Message:string, ?Duration:float = external {}, ?Color:color = external {})<transacts><predicts>:void

# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<native><public>(Message:message, ?Duration:float = external {}, ?Color:color = external {})<transacts><predicts>:void

# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<public>(Message:diagnostic, ?Duration:float = external {}, ?Color:color = external {})<transacts>:void = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }
Warn(Text:string)<transacts>:void = Print(Text, ?Duration := 5.0, ?Color := NamedColors.Red)
```
