# struct

> 要約: データをまとめる`struct`はコピーで渡るので、書き換えが元に反映されません。その性質と書き方を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

grid_pos := struct<computes>:
    X:int = 0
    Y:int = 0

Origin:grid_pos = grid_pos{}

# 引数を書き換えず、新しい値を返す
MoveRight(P:grid_pos)<computes>:grid_pos =
    grid_pos{X := P.X + 1, Y := P.Y}

Run()<transacts>:int =
    var P:grid_pos = Origin
    set P = MoveRight(P)
    set P.Y = 4
    P.X + P.Y
```

マス目の座標をまとめた`grid_pos`です。MoveRightは、受け取った引数を書き換えずに、新しい値を作って返します。

structは値型なので、代入や引数渡しのたびにコピーされます。座標や、設定をまとめた値のように、渡した先で勝手に変わってほしくないデータにオススメです。書き換えを共有したい場合は、[class](class.md)を使います。

## 書き方
```verse
name := struct:
    X:int = 0

pair := struct{X:int = 0, Y:int = 0}
```

`:`の下にフィールドを並べる書き方と、`{}`で1行にまとめる書き方があります。空の`struct{}`や、`box(t:type) := struct:`のように型引数を取るstructも定義できます。

付けられる指定子は`<concrete>`、`<persistable>`と、`<computes>`などのエフェクトです。`<unique>`、`<castable>`、`<abstract>`、`<final>`を付けるとV3596になります。

## 比べるとき
全部のフィールドが比べられる型（[comparable](comparable.md)）なら、`=`で比べることができ、mapのキーにもできます。中身が同じなら、別々に作った値でも等しくなります。ただし、配列やmapのフィールドがあるstructは、`=`では比べられますが、mapのキーにはできません（V3502）。

| フィールド | `=`で比べられるか |
|---|---|
| int、float、string、enum、比べられるstruct | 比べられます |
| `<unique>`の付いたclass | 比べられます（同じ実体かどうか） |
| `<unique>`の無いclass、関数の型`type{_():void}` | 比べられません（V3509） |

## できないこと

| 書いたもの | 結果 |
|---|---|
| メソッド / `var`フィールド | V3603 / V3607 |
| 継承`struct(a)`、interfaceの実装 | V3595 |
| 自分自身を含むフィールド（`Next:?p`、`Children:[]p`、別のstructを通して戻ってくる形） | V3583 |
| 関数の中で定義 | V3502 |
| `<constructor>`の関数でstructを作る | V3502。普通の関数で返します |
| `p[X]`でキャスト | V3509 |

フィールドを1つずつ書き換えたいstructや、モジュール直下の定数にしたいstructには、`<computes>`を付けておくのがオススメです。

| 書いたもの | `struct` | `struct<computes>` |
|---|---|---|
| `var P:p`の`set P.X = 5`、`var A:[]p`の`set A[0].X = 5` | V3509 | 通る |
| モジュール直下の定数`A:[]p = array{p{X := 1}}` | V3512 | 通る |
| `var`の無い`P := p{}`の`set P.X = 5` | V3509 | V3509 |
| フィールドに`C:c = c{}`（`c`は指定子の無いclass） | 通る | V3512。`c`が`class<computes>`なら通る |

自分自身を含む形（木やリスト）を作りたい場合は、[class](class.md)にします。メソッドを持たせたくなった場合は、拡張関数`(P:p).Double()<computes>:int = P.X * 2`を外に書いてあげましょう。

## コピーに注意

`S2 := S1`のあとでS1を変えても、S2は変わりません。コピーを書き換えても、元の配列やmapはそのままです。

ただし、structの中にclassを入れている場合は、そのclassの参照は共有されます。コピーしたstructから中身を書き換えると、元の方にも反映されるというわけです。

## 関連
- [class](class.md) / [tuple](tuple.md) / [set](set.md) / [comparable](comparable.md) / [persistable](persistable.md)
