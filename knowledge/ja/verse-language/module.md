# module（名前空間）

> 要約: 別のファイルやモジュールの定義が使えない、というときのために、`module`の作り方と間違えやすい所を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Name<public> := module:
    Value<public>:int = 1
    Child<public> := module:
        Other<public>:int = 2
```

`名前 := module:`で、定義をまとめられます。`.verse`を置いたフォルダも、そのままモジュールになります。使う側は`using { 名前 }`（[using](using.md)）か、`名前.定義`とドットで書きます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

scoring := module:
    Limit<public>:int = 100

    Clamp<public>(Value:int)<computes>:int =
        if (Value > Limit):
            Limit
        else:
            Value

# using なしでもドットで参照できる
Run()<transacts>:int =
    scoring.Clamp(250)
```

スコアの上限と、上限を超えた値を上限にそろえる関数をscoringにまとめています。`using`を書かなくても、`scoring.Clamp(250)`のようにドットで呼べます。

外から使うものには`<public>`を付けます。指定子の無い定義はinternalなので、外から参照するとV3593になります。

## フォルダがモジュール名になります

フォルダ名がそのままモジュール名になり、同じフォルダのファイルどうしなら、`using`を書かなくても互いの定義を使えます。

フォルダ名が数字で始まると、V3005になります。また、Roundのような標準の関数と同じ名前をモジュール名にすると、V3532になります。

`UI`というフォルダ名にも注意が必要です。標準のAPIにも`UI`というモジュールがいくつかあります。そのため、`using { /Verse.org/Input }`や`using { /UnrealEngine.com/Temporary }`のあるファイルで自分の`UI`を使うと、どちらを指すのか決まらず、V3588になります。`using { /Verse.org/SceneGraph }`の場合も、UEFNのビルドで同じエラーになります。

このときは、`using { Parent.UI }`のように、親のモジュールから書いてください（[名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)）。

## 書けるものと書けないもの
| 項目 | 結果 |
|---|---|
| 本体に書けるもの | 定義だけ（`Print("x")`のような式はV3585） |
| データの定義 | 型が必須（`Limit<public> := 100`はV3547） |
| モジュール直下の`var` | `weak_map`だけ（ほかはV3502） |
| モジュールを値にする | V3502 |
| classや関数の中で定義 | V3502（モジュールの中のモジュールは可） |
| `(M:)F`とモジュール名を付けて書くだけ | usingが無いとV3506 |

モジュールは値ではないので、変数や引数にはできません。別名を付けたい場合は、`n := m`ではなく`Alias := import(/パス)`を使います（[using](using.md)）。

同じ名前のモジュールを1つのファイルに2回書くと、V3532になります。モジュールの外にある定義と同じ名前を、中で定義した場合もV3532です。

## 定数の右辺に書けるもの
モジュール直下の定数は、右辺に書けるものが関数の中より少なくなっています。

| 書いたもの | 結果 |
|---|---|
| リテラル、計算`1.0 * 2.0`、配列、map、option | 通ります |
| 前に書いた定数を使う`B:int = A + 1` | 通ります |
| 後に書いた定数を使う | V3502 |
| 関数の呼び出し`A:int = F()`、`Sqrt(4.0)` | V3582（`<computes>`の関数でも同じ） |
| 埋め込みのある文字列`"a{1}"` | V3582（`"a" + "b"`は通ります） |
| `class<computes>`や`struct<computes>`のインスタンス`A:c = c{}` | 通ります |
| エフェクトを書いていないclassやstructのインスタンス | V3512 |
| 失敗するかもしれない式`A[0]`、int同士の割り算`1 / 2` | V3512 |

どうしても関数で計算したい値は、定数ではなく関数にして、使う所で呼びます。

## 循環importは避けます

2つのモジュールが互いに`using`する形は型チェックを通りましたが、公式ドキュメントは循環importを禁止しています。UEFNで通る前提にはしないでください。

## 関連
- [using](using.md) / [external](external.md) / [public](public.md) / [internal](internal.md)
- [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
