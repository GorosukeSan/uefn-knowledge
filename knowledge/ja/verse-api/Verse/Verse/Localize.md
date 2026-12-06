# Verse.Localize

> 要約: message を今の言語の string にする。引数つきの message は埋め込んだ値ごと文字列になる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes a `string` by localizing `Message` based on the current `locale`.
Localize<native><public>(Message:message)<reads>:string
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Localize(<localizes> の Hello) と Localize(P23N(5))` → `plain=Hello withArg=n=5`
