# converges

> 要約: digestで見かける`<converges>`を自分の関数に付けるとエラーになります。書ける場所と、初期値で関数を呼べない理由を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
factory := interface:
    Make()<converges>:int          # 抽象メソッド
Use(G()<converges>:int):int        # 関数の型
```

`<converges>`は、「この関数は必ず終わる」ということを表す効果指定子です。書けるのは、ネイティブの宣言、抽象メソッド、関数の型だけです。

自分で中身を書く関数には付けられません。digestをまねて付けると、V3565になります。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| interfaceの抽象メソッド、関数の型、digestのネイティブ宣言 | 可 |
| 自作の関数の実装、`<converges>`のメソッドを実装するoverride | 不可（V3565） |
| 自作のclass | 不可（V3565） |

## 初期値で呼べる関数
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

palette := class:
    # MakeColorFromHex は converges なので初期値に使える
    Accent:color = MakeColorFromHex("ff8800")

converges_demo_device := class(creative_device):
    # 必ず終わる関数だけを受け取る引数
    Use(Builder()<converges>:int)<computes>:int =
        0

    OnBegin<override>()<suspends>:void =
        Colors := palette{}
        Print("red={Colors.Accent.R}")
```

定数やフィールドの初期値で呼べるのは、MakeColorFromHexのような`<converges>`の関数です。自作の関数は、`<computes>`を付けていても初期値では呼べません（V3582）。

色のような値を初期値で作りたいときは、この違いを知っておくと迷わないはずです。

## ほかの効果との関係

`<converges>`の効果は空です。つまり`var`を読まず、終わらないということもありません。

そのため`<computes>`の関数は、`<converges>`の型の引数には渡せません（V3509）。`<computes>`や`<transacts>`を一緒に書くこともできず、V3565になります。

## 関連
[computes](computes.md) ／ [effects](effects.md) ／ [native](native.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
