# Temporary（モジュール）

> 要約: 配列を並べ替える`SortBy`が入ったモジュールです。UIや古い座標の型も、この下のモジュールにあります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary`

## 使い方
`SortBy`には、配列と、「左を先に並べるなら成功する」関数を渡します。次の例は、スコアの高い順に並べます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

score_row := struct:
    Player:player
    Score:int

IsHigher(Left:score_row, Right:score_row)<computes><decides>:void =
    Left.Score > Right.Score

Ranking(Rows:[]score_row):[]score_row =
    SortBy(Rows, IsHigher)
```

元の配列は変わらず、並べ替えた新しい配列が返ります。比べる向きを`<`に変えると、低い順になります。

## 動きと注意点
### 同じ値どうしの順番
比べる関数がどちらの向きでも失敗する2つは、元の順番のまま並びます。同点のときの順番も決めたいなら、「同点で、しかも2つ目の値で勝っている」という条件を`or`でつなぎます。次の条件は、`score_row`に倒された回数の`Deaths:int`を足して、同点なら少ない人を先にします。

```verse
Left.Score > Right.Score or (Left.Score = Right.Score and Left.Deaths < Right.Deaths)
```

`Left.Score = Right.Score`を省くと、点の低い人が前に来ることがあります。

### 比べる関数で使えるもの
比べる関数は`<computes>`なので、`var`の値は読めません。比べるのに必要な値は、上の例の`score_row`のように、先に構造体へまとめておきます。

### 下にあるモジュール
| モジュール | 内容 |
| --- | --- |
| [UI](../UI/README.md) | 画面に出すウィジェット |
| [SpatialMath](../SpatialMath/README.md) | 古いほうの座標の型。新しく書くなら`/Verse.org/SpatialMath`を使う |
| `Diagnostics` | ログと[デバッグ描画](../debug_draw/README.md) |
| `Curves` | [editable_curve](../editable_curve/README.md) |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SortBy` | 配列を並べ替えた、新しい配列を返す |

## 関連
- [得点の高い順に順位表を出す](../../../uefn/06_Samples/LeaderboardSort.md)
