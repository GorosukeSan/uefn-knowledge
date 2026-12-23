# module（名前空間）

> 要約: 別のファイルやモジュールの定義が使えない、というときのために、`module`の作り方と引っかかりやすい所を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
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

スコアの上限と、上限で丸める関数をscoringにまとめています。`using`を書かなくても、`scoring.Clamp(250)`のようにドットで呼べます。

外から使うものには`<public>`を付けます。指定子の無い定義はinternalなので、外から参照するとV3593になります。

## フォルダがモジュール名になります

フォルダ名がそのままモジュール名になり、同じフォルダのファイルどうしはimportがいりません。

フォルダ名が数字で始まると、V3005になります。また、RoundやUIのような標準の名前をモジュール名にすると、V3588やV3532になります。

とくにv44.00で`/Verse.org/SceneGraph`に`UI`という子モジュールが入ったので、自分の`UI`フォルダと曖昧になってしまいます（V3588）。

## 書けるものと書けないもの
| 項目 | 結果 |
|---|---|
| 本体に書けるもの | 定義だけ（`Print("x")`のような式はV3585） |
| データの定義 | 型が必須（`Limit<public> := 100`はV3547） |
| モジュール直下の`var` | `weak_map`だけ（ほかはV3502） |
| モジュールを値にする | V3502 |
| classや関数の中で定義 | V3502（モジュールの中のモジュールは可） |
| `(M:)F`の修飾だけ | usingが無いとV3506 |

モジュールは値ではないので、変数や引数にはできません。

## 循環importは避けます

2つのモジュールが互いに`using`する形は型チェックを通りましたが、公式ドキュメントは循環importを禁止しています。UEFNで通る前提にはしないでください。

## 確認したこと
- v43.00で確認: フォルダ名が数字で始まるとV3005になること。
- ビルドで確認（v44.00）: `/Verse.org/SceneGraph`の`UI`子モジュールと、自分の`UI`フォルダが曖昧になること。

## 関連
- [using](using.md) / [external](external.md) / [public](public.md) / [internal](internal.md)
- [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
