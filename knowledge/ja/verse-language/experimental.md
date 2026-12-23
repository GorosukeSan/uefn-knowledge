# @experimental

> 要約: 型チェックは通ったのに公開できないかもしれない、というときに確認したい`@experimental`の印を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書けない）
@experimental
```

`@experimental`は、実験的なAPIに付いている印です。digestには出てきますが、ユーザーが書くとV3593になります。

付いているのは、class、struct、データ、関数、enumとその要素、interface、型エイリアス、属性、モジュールです。

## 公開前に確認する
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

experimental_demo_device := class(creative_device):
    # 使う API の宣言に @experimental が無いか、公開前に確かめる
    OnBegin<override>()<suspends>:void =
        Print("check the digest before publishing")
```

experimentalのAPIを使うコードは型チェックを通りますが、公開するときに止まる可能性があります。今の版でどこまで止まるのかは、UEFNではまだ確認していません。

通ったから公開できると考えずに、使うAPIの宣言に`@experimental`が無いかを、公開前に確かめてください。

## 形が変わることがあります

experimentalのAPIは予告なく削除や改名がされることがあり、正式版で形が変わることも多いです。版ごとに印の有無も変わるので、使う版のdigestで確かめましょう。

experimentalに頼る部分は、あとで外せるように分けておくのがオススメです（[公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)）。

## 確認したこと
- ソースで確認: `@experimental`が付いている定義の種類。
- 未検証: 現在の版で、experimentalのAPIを使う島の公開がどこまで止まるか。

## 関連
[available](available.md) ／ [deprecated](deprecated.md) ／ [PublishCompatibilityRules](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
