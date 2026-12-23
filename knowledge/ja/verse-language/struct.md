# struct

> 要約: データをまとめる`struct`はコピーで渡るので、書き換えが元に反映されません。その性質と書き方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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

structは値型なので、代入や引数渡しのたびにコピーされます。座標や設定の組のように、渡した先で勝手に変わってほしくないデータにオススメです。書き換えを共有したい場合は、[class](class.md)を使います。

## 書き方
```verse
# 断片
name := struct:
    X:int = 0

pair := struct{X:int = 0, Y:int = 0}
```

`:`の下にフィールドを並べる書き方と、`{}`で1行にまとめる書き方があります。空の`struct{}`や、`box(t:type) := struct:`のように型引数を取るstructも定義できます。

全部のフィールドがcomparableなら、`=`で比べることもできます。

## できないこと

| 書いたもの | 結果 |
|---|---|
| メソッド / `var`フィールド / 継承`struct(a)` | V3603 / V3607 / V3595 |
| 自分自身を含むフィールド（`Next:?p`） | V3583 |
| 関数の中で定義 | V3502 |
| classのフィールドを持つstructを`=`で比べる | V3509 |
| `var P:p`の`set P.X = 5` | 素の`struct`はV3509、`struct<computes>`は通る |
| モジュール直下の定数`A:[]p = array{p{X := 1}}` | 素の`struct`はV3512、`struct<computes>`は通る |

メソッドを持たせたくなった場合は、拡張関数を外に書いてあげましょう。

## コピーに注意

`S2 := S1`のあとでS1を変えても、S2は変わりません。コピーを書き換えても、元の配列やmapはそのままです。

ただし、structの中にclassを入れている場合は、そのclassの参照は共有されます。コピーしたstructから中身を書き換えると、元の方にも反映されるというわけです。

## 確認したこと
- 確認済み（v44.10）: UEFNのセッションで、`S2 := S1`のあとにS1を変えてもS2は変わらないこと。
- 確認済み（v44.10）: UEFNのセッションで、structに入れたclassの参照は共有されること。

## 関連
- [class](class.md) / [tuple](tuple.md) / [set](set.md) / [comparable](comparable.md) / [persistable](persistable.md)
