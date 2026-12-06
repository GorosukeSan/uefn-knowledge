# roly_poly.Damage

> 要約: ローリーポリーに、`Amount` ぶんのダメージを発信元なしで与える。`Amount` が 0 未満ならダメージは発生せず、発信元とダメージ元が分かる場合は `damage_args` を取るオーバーロードを使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Amount:float):void = external {}

# Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Args:damage_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- イベント経由のダメージでは、プレイヤーはローリーポリーから振り落とされない。
