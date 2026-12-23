# @experimental

> 要約: 型チェックを通っても、公開する島では使えないAPIに付いている`@experimental`の印を紹介します。
> 対象: UEFN v44.10

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書けない）
@experimental
```

`@experimental`は、実験的なAPIに付いている印です。digestには出てきますが、ユーザーが書くとV3593になります。

付けられる定義は、class、struct、データ、関数、enumとその要素、interface、型エイリアス、属性、モジュールです。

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

experimentalのAPIを使うコードは型チェックを通りますが、experimentalの機能を使った島は公開できません。v44.00のリリースノートでは、Scene Graph Inputや`timer`などがexperimentalのままで、公開する島では使えません。

通ったから公開できると考えずに、使うAPIの宣言に`@experimental`が無いかを、公開前に確かめてください。

## 形が変わることがあります

experimentalのAPIは予告なく削除や改名がされることがあり、正式版で形が変わることも多いです。版ごとに印の有無も変わるので、使う版のdigestで確かめましょう。

experimentalに頼る部分は、あとで外せるように分けておくのがオススメです（[公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)）。

## 関連
[available](available.md) ／ [deprecated](deprecated.md) ／ [PublishCompatibilityRules](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
