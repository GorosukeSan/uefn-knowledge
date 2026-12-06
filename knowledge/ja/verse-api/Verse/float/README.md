# float

> 要約: 64 ビットの浮動小数点数。0 での割り算や Inf・NaN の扱い。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# 組み込み型 float
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsFinite](IsFinite.md)（拡張） | Returns `X` if `X` is finite. Fails if `X` is one of:` * `+Inf` * `-Inf` * `NaN` |
| [IsAlmostZero](IsAlmostZero.md)（拡張） | Succeeds if `Val` is within `AbsoluteTolerance` of `0.0`. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Floor(-1.5)・Round(±2.5)・Int(-1.7)・Floor(Inf)・Floor(7/-3)` → `floor(-1.5)=-2 round(2.5)=2 round(-2.5)=-2 int(-1.7)=-1 floorInf=fail floor(7/-3)=-3`
- 片側だけ確認（v44.00 実機）: `1/0・-1/0・0/0・Inf・NaN = NaN・オーバーフロー・1/3 の表示` → `1/0=Inf -1/0=-Inf 0/0=NaN infLit=Inf nanEq=true big=Inf tiny=0.333333`
- 片側だけ確認（v44.00 実機）: `境界の入力: 0.5 刻みの値（0.5〜4.5、負の値）、2.5 の前後、計算で作った 5/2 と -7/2 を Round` → `round: 0.5=0 1.5=2 2.5=2 3.5=4 4.5=4 -0.5=0 -1.5=-2 -3.5=-4 2.4999999=2 2.5000001=3 computed(5/2)=2 computed(-7/2)=-4`
- 片側だけ確認（v44.00 実機）: `別の関数と比べる: Int を正負の値で、Floor / Ceil と並べる（0 向きの切り捨てなら負の値で Ceil と同じ）` → `int: 1.7=1 -0.2=0 -1.7=-1 0.9999999=0 -0.9999999=0 2.0=2 -2.0=-2 | compare -1.7: floor=-2 ceil=-1 int=-1 | compare 1.7: floor=1 ceil=2 int=1`

## 仕様
### 値の範囲と特別な値
- 64 ビットの IEEE-754 倍精度。最大値 `1.7976931348623157e308`。`Inf`・`NaN` は `/Verse.org/Verse` の定数として書ける。`PiFloat` も定数。
- 0 で割ってもエラーにも失敗にもならない（`1.0/0.0 = Inf`、`0.0/0.0 = NaN`）。あふれても Inf になるだけ。
- **`NaN = NaN` が成り立つ**（IEEE-754 と逆）。`NaN <> NaN` は偽。`NaN < 1.0`・`NaN > 1.0`・`NaN > Inf` はどれも偽。
- -0.0 と 0.0 は区別されない（`-0.0 = 0.0` が成り立ち、表示も `0.000000`）。ネイティブ関数の多くは引数を `Extensionalize`（`X + 0.0`）して -0.0 を +0.0 にしてから計算する（Sqrt・Tan・ArcTan(Y, X)・Ln・Pow の底）。
### 関係する関数（/Verse.org/Verse）
| 種類 | 関数 |
|---|---|
| int にする（失敗あり） | [Round](../Verse/Round.md)（偶数丸め）・[Floor](../Verse/Floor.md)・[Ceil](../Verse/Ceil.md)・[Int](../Verse/Int.md)（0 向き） |
| 判定 | [IsFinite](IsFinite.md)・[IsAlmostZero](IsAlmostZero.md)・[IsAlmostEqual](../Verse/IsAlmostEqual.md) |
| 比べる・収める | [Min](../Verse/Min.md)・[Max](../Verse/Max.md)・[Clamp](../Verse/Clamp.md)・[Sgn](../Verse/Sgn.md)・`Abs` |
| 三角関数（ラジアン） | [Sin](../Verse/Sin.md)・[Cos](../Verse/Cos.md)・[Tan](../Verse/Tan.md)・[ArcSin](../Verse/ArcSin.md)・[ArcCos](../Verse/ArcCos.md)・[ArcTan](../Verse/ArcTan.md) |
| 双曲線関数 | [Sinh](../Verse/Sinh.md)・[Cosh](../Verse/Cosh.md)・[Tanh](../Verse/Tanh.md)・[ArSinh](../Verse/ArSinh.md)・[ArCosh](../Verse/ArCosh.md)・[ArTanh](../Verse/ArTanh.md) |
| 指数・対数 | [Exp](../Verse/Exp.md)・[Ln](../Verse/Ln.md)・[Log](../Verse/Log.md)・[Pow](../Verse/Pow.md)・[Sqrt](../Verse/Sqrt.md) |
| 補間 | [Lerp](../Verse/Lerp.md) |
| 文字列 | [ToString](../Verse/ToString.md)（`%f` 形式・6 桁） |
### int との行き来
- int → float: `I * 1.0`（int × float の `*` がある）。`I + 0.0` は型エラー（→ [operator_add](../Verse/operator_add.md)）。
- float → int: Round / Floor / Ceil / Int（すべて `<decides>`、NaN・Inf で失敗、±2^63 を超えると実行時エラー）。
- 定義域の外の入力は、ほとんどの関数で失敗ではなく NaN・Inf を返す（Sqrt(-1)・Ln(0)・ArCosh(0.5) など）。例外は ArcSin・ArcCos で、入力を [-1, 1] に切り詰める。

## 注意点
- Round は偶数丸め（2.5 → 2、-2.5 → -2）で、Int は 0 に向かって切り捨てる（-1.7 → -1）。
- NaN かどうかは `X = NaN` で確かめられる（他の言語の `X != X` は使えない）。有限かどうかは `X.IsFinite[]`。
- 0 で割ってもエラーにならないので、NaN・Inf が気づかないうちに広がる。int にする前（Round など）に失敗で止まる。
