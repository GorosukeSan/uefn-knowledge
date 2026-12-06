# roly_poly.Heal

> 要約: ローリーポリーを `Amount` ぶん発信元なしで回復する。`Amount` が 0 未満なら回復せず、発信元と回復元が分かる場合は `healing_args` を取るオーバーロードを使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
# Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
Heal<override>(Amount:float):void = external {}

# Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
Heal<override>(Args:healing_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
