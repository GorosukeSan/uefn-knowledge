# archetype

> 要約: classやstructの値を作るときに、`=`で書いてエラーになった、別のフィールドを参照できなかった、という所をまとめました。
> 対象: UEFN v44.10

## 書き方
```verse
point{X := 1, Y := 2}
point:
    X := 1
    Y := 2
point{let{A := 2}, X := A, Y := A * 2}     # 両方で使う値
```

`point{X := 1}`のように、フィールド名と値を並べて作る式をアーキタイプと呼びます。classでもstructでも同じ形で、書かなかったフィールドはデフォルト値になります。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

box := class:
    Width:int = 1
    Height:int = 1
    Area:int = 1

box_demo_device := class(creative_device):
    # let の値を複数のフィールドで使う
    MakeSquare(Side:int)<transacts>:box =
        box:
            let:
                Size := Side
            Width := Size
            Height := Size
            Area := Size * Size

    OnBegin<override>()<suspends>:void =
        Square := MakeSquare(4)
        Print("area={Square.Area}")
```

MakeSquareは、一辺の長さから正方形のboxを作る関数です。ここで気を付けたいのが、アーキタイプの中では別のフィールドを名前で参照できないことです。

たとえば`point{X := 1, Y := X}`はV3506になります。そのため、複数のフィールドで使いたい値は、`let`でSizeに入れてから使い回してあげます（[let](let.md)）。

## エラーになる書き方
| 書いたもの | 結果 |
|---|---|
| `point{X = 1}` / `point{1}` | V3552。フィールドは`:=`で書きます。`X = 1`では、`X`という変数が無いとV3506も出ます |
| `point()` | V3509 |
| デフォルト値の無いフィールドを省く | V3600 |
| 同じフィールドを2回書く | V3532 |
| 無いフィールド名、メソッドの名前（`box{F := 3}`） | V3506 |
| privateなフィールドを外から指定 | V3593 |
| `<final>`のフィールドを指定 | V3568 |
| `<abstract>`のclass | V3571 |
| interface | V3502 |
| 型を決めていないパラメトリックなclass（`box{}`） | V3605。`box(int){}`と書きます |
| `let:`より前で、その値を使う | V3506 |
| 値の所で`<suspends>`の関数を呼ぶ | V3512。先に変数で受けてから渡します |

継承したclassでは、親のフィールドも同じ所に並べて書きます。

また、フィールドを並べる所に`set`は書けません。途中で書き換えたい変数がある場合は、`block:`の中に書きます。フィールドのデフォルト値で、関数を呼んで作ろうとするとV3582になります。

## 評価の順番
フィールドは、宣言した順ではなく書いた順に評価されます。書く順番は、宣言と違っていても大丈夫です。間に`let:`や`block:`を書くと、それも書いた順に実行されます。

classの中に`block:`がある場合は、アーキタイプの値が全部入った後に実行されます。

値の所には、失敗する可能性がある式も書けます。`score{Value := Scores[0]}`のように書くと、`Scores[0]`が失敗したときは生成そのものが失敗します。そのため、`if`の条件や`<decides>`の関数の中で使います。失敗できない場所に書くとV3512です。

## コンストラクタを使う場合
`<constructor>`を付けた関数は、`MakePoint(1)`の形で呼びます。`MakePoint<constructor>(1)`と書けるのは、アーキタイプや別のコンストラクタの中だけで、外で書くとV3627になります。

コンストラクタへ委譲する前に書いたフィールドは、そのまま残ります（[クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)）。

## 関連
[class](class.md) ／ [struct](struct.md) ／ [let](let.md) ／ [named_argument](named_argument.md) ／ [constructor](constructor.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
