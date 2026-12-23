# bundle_offer

> 要約: 複数の `offer` を1つの購入可能なオファーにまとめる `bundle_offer`。含まれるオファーの一覧 `Offers` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
bundle_offer<native><public> := class<castable>(offer):
    Offers<native><public>:[]tuple(offer, int) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Offers` | `Offers<native><public>:[]tuple(offer, int) = external {}` |  |
