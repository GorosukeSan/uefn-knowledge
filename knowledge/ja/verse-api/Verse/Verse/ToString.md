# Verse.ToString

> 要約: float / int / char / string を文字列にする。float は C の `printf("%f")` と同じ形（小数点以下 6 桁、指数表記なし）で、NaN は `NaN`、Inf は `Inf`、-Inf は `-Inf`。int はそのまま 10 進。文字列の中の `"{X}"` も同じ関数を通る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes a `string` representation of `Val`.
ToString<native><public>(Val:float)<reads><predicts>:string

# Makes a printable `string` representation of `Val`.
ToString<native><public>(Val:int)<computes><predicts>:string

# Returns `String` without modification.
ToString<public>(String:string)<computes><predicts>:string = external {}

# Makes a `string` from `Character`.
ToString<native><public>(Character:char)<computes><predicts>:string
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ToString(1.5), (0.1), (-3), (1.0e20), NaN, 無限大` → `f=1.500000 f2=0.100000 i=-3 big=100000000000000000000.000000 nan=NaN inf=Inf`

## 仕様
  - NaN → `NaN`、+Inf → `Inf`、-Inf → `-Inf`。
  - 大きな値は指数表記にならず全桁が出る（`1.0e20` → `100000000000000000000.000000`、float の最大値は 309 桁）。
  - 小数第 7 位以下は丸められる（`0.0000005` → `0.000000`、`0.0000015` → `0.000002`）。2 進の値をそのまま丸めるので、10 進で .5 に見える値の向きは一定しない。
  - -0.0 は `0.000000`（Verse の値としては -0.0 と 0.0 の区別が無い）。小さな負の値は `-0.000000` になる（`-0.0000001`）。
- int 版: `Printf("%lld")` 相当。`<computes>`。

## 注意点
- 表示に使うときは桁を自分で整える（例: `Round[X * 100.0]` を int にしてから文字列にする）。6 桁固定なので `1.500000` のように余計な 0 が付く。
- 表示が同じでも値が同じとは限らない（`0.1 + 0.2` は `0.300000` と出るが 0.3 とは等しくない）。

## 例
```verse
IntStr(I:int)<computes>:string = ToString(I)
FloatStr(F:float)<reads>:string = ToString(F)
Percent(Part:float, Whole:float)<reads>:string =
    if (Whole <> 0.0, P := Round[Part / Whole * 100.0]) then "{P}%" else "-"
```
