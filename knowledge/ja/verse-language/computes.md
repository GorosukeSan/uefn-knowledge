# computes

> 要約: `<computes>`を付けたら`var`が読めない、`Print`が呼べないとエラーになった。何ができて何ができないのかをまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

point := struct<computes>:
    X:int = 0
    Y:int = 0

computes_demo_device := class(creative_device):
    Add(A:point, B:point)<computes>:point =
        point{X := A.X + B.X, Y := A.Y + B.Y}

    # 再帰も書ける
    Factorial(N:int)<computes>:int =
        if (N <= 1):
            1
        else:
            N * Factorial(N - 1)

    OnBegin<override>()<suspends>:void =
        Sum := Add(point{X := 1}, point{Y := 2})
        Print("x={Sum.X} y={Sum.Y} f={Factorial(5)}")
```

`<computes>`は、状態を読み書きせず、`var`のような書き換えられる値も作らないことを表すエフェクト指定子です。同じ入力には、いつも同じ結果を返します。Addは2つの座標を足すだけ、Factorialは階乗を計算するだけなので付けられます。

「必ず終わる」という指定ではないので、Factorialのような再帰も書けます。

## 書き方
```verse
名前(引数)<computes>:戻り値型
名前(引数)<computes><decides>:戻り値型
point := struct<computes>:
```

関数・メソッド、class・struct・interface、関数の型に付けられます。

## できないこと
| 項目 | 結果 |
|---|---|
| `var`の定義・読み出し | V3512 |
| 指定の無いclass / structの生成 | V3512（`class<computes>` / `struct<computes>`なら作れます） |
| `Sqrt`、`Print`の呼び出し | V3512 |
| `class<computes>`の親 | 親のclass・interfaceにも`<computes>`が要ります |
| `class<computes>`の`var`フィールド | V3512 |
| 関数の型 | `<computes>`の関数は`<transacts>`の引数に渡せます。逆はV3509 |
| `<transacts>` `<converges>`との併用、`<computes><computes>` | V3565 |
| 定数・フィールドの初期値で自作の`<computes>`関数を呼ぶ | V3582 |

`<suspends>`・`<reads>`・`<writes>`・`<allocates>`とは一緒に書けます。また、`<localizes>`の引数付き関数は、`<computes>`の中から呼べません（V3512）。

## 公開する前に
The Book of Verseでは、`<reads>`の無い関数は「同じ入力なら必ず同じ出力になる」関数として扱われ、公開した後に本体を変えられないとされています（[公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)）。

あとで状態を読むようになりそうな公開APIには付けずに、[reads](reads.md)にしておくのがオススメです。

## 関連
[effects](effects.md) ／ [converges](converges.md) ／ [reads](reads.md) ／ [decides](decides.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
