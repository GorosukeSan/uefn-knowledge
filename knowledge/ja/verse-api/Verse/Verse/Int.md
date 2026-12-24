# Verse.Int

> 要約: 小数部分を捨てて、`float`を`int`にします。正の数でも負の数でも、0に近い方になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
左右の傾きや座標のように、正と負を同じ扱いにしたい値に向いています。[Floor](Floor.md)だと`-0.5`が`-1`になり、0の周りで左右がそろいません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 中央から何マス離れているか。左は負、右は正
GetCellOffset(OffsetCentimeters:float, CellSize:float)<transacts><decides>:int =
    Int[OffsetCentimeters / CellSize]
```

## 動きと注意点
- `Int[1.9]`は`1`、`Int[-1.9]`は`-1`です（v44.00）。
- `NaN`と`Inf`では失敗します。
- `Int[1.0e30]`のように`int`に入りきらない値では、`if`の中でも失敗にならず、実行時エラーでセッションのVerseがすべて止まりました（v43.12）。とても大きな値になる可能性があるなら、先に`X > -9.0e18, X < 9.0e18`のように範囲を調べます。

## 宣言
```verse
# Returns the `int` that equals `Val` without the fractional part.
# Fails if `not IsFinite(val)`.
Int<native><public>(Val:float)<decides><reads><predicts>:int
```

## 関連
- [Round](Round.md)
- [Floor](Floor.md)
