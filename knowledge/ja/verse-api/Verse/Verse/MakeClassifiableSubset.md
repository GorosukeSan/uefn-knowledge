# Verse.MakeClassifiableSubset

> 要約: インスタンスの配列から、型で問い合わせできる集合を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@experimental
# Constructs a `classifiable_subset` containing the `InElements`.
MakeClassifiableSubset<native><public>(InElements:[]t where t:type)<converges>:classifiable_subset(t)
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a のインスタンス 2 つから作り、Contains[a] / [b] / [基底]` → `a=ok b=fail base=ok`
