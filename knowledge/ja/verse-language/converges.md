# converges

> 要約: digestで見かける`<converges>`を自分の関数に付けるとエラーになります。書ける場所と、初期値で関数を呼べない理由を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
factory := interface:
    Make()<converges>:int          # 抽象メソッド
Use(G()<converges>:int):int        # 関数の型
```

`<converges>`は、「この関数は必ず終わる」ということを表すエフェクト指定子です。書けるのは、ネイティブの宣言、抽象メソッド、関数の型だけです。

自分で中身を書く関数には付けられません。digestをまねて付けると、V3565になります。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| interfaceの抽象メソッド、関数の型、digestのネイティブ宣言 | 可 |
| 自作の関数の実装、`<converges>`のメソッドを実装するoverride | 不可（V3565）。overrideの指定子を`<computes>`に変えても、V3532 / V3523です |
| 自作のclass・struct・interface | 不可（V3565） |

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

色のような値を初期値で作りたいときは、この違いに注意してください。

| フィールドの初期値 | 結果 |
|---|---|
| `1 + 2 * 3`、`if`、`for`、`logic{}` | 書けます |
| `(array{1})[0] or 0` | 書けます |
| `(array{1})[0]` | V3512（失敗する可能性があります） |
| `if (X := (array{1})[0]) then X else 0` | V3512（条件の中でも、失敗する可能性がある式に名前は付けられません。`or`で書きます） |
| 自作のclassの生成 `d{}`、`event(int){}` | 書けます |
| 自作の関数・`<constructor>` | V3582 |
| `Sqrt(2.0)`、`"{1}"` | V3582 |

表はclassのフィールドの結果です。モジュール直下の定数では、指定子の無いclassの生成と`event(int){}`がV3512になります（`class<computes>`なら書けます）。

自作の関数で初期値を決めたいときは、フィールドを`var`にして、classの`block:`で`set`します。`block:`からは`<transacts>`の関数も呼べます。ローカル変数の初期値と、引数のデフォルト値にはこの制限が無く、自作の関数も書けます。ただし引数のデフォルト値では、指定子の無い関数はV3512になります。

## ほかのエフェクト指定子との関係

`<converges>`は、許されるエフェクトが1つも無い指定です。`var`は読めず、終わらない可能性のある処理も書けません。

`<computes>`の関数は、再帰などで終わらない可能性があるので、`<converges>`の型の引数には渡せません（V3509）。`<computes>`や`<transacts>`を一緒に書くこともできず、V3565になります。

## 関連
[computes](computes.md) ／ [effects](effects.md) ／ [native](native.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
