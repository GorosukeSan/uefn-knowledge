# @deprecated

> 要約: ビルドは通るのに警告V2009が出る、というときの原因の`@deprecated`と、移行先の調べ方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書けない）
@deprecated
@deprecated {Message := "Use ... instead."}
```

`@deprecated`は、使うのをやめてほしい定義に付く属性です。digestではよく見かけますが、ユーザーのコードに書くとV3593になります。

## 使うとどうなるのか
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Marketplace }
using { /Verse.org/Simulation }

deprecated_demo_device := class(creative_device):
    # 非推奨でもビルドは通る。Message の移行先へ置き換える
    OldPrice()<transacts>:price_vbucks =
        MakePriceVBucks(100.0)

    OnBegin<override>()<suspends>:void =
        Price := OldPrice()
```

非推奨の定義を使っていても、ビルドは通ります。ただし、警告V2009と一緒にMessageの内容が表示されます。

置き換え先はこのMessageに書かれているので、警告が出たら読んで、移行してあげましょう。

## 放っておくとエラーになる場合

Messageは任意です。ただし、廃止する版（DiscontinuedAtFNVersion）が指定されたものは、その版以降エラーになります。この場合、Messageは必須です。

警告のまま放置していると、廃止された版で急にビルドが通らなくなるので注意してください。

## 付いている場所

class、struct、データ、関数、enumとその要素、interface、属性、型エイリアス、モジュールに付いています。

また、非推奨の指定をoverrideで変えるとV3706になります。

## 確認したこと
- ソースで確認: 付いている定義の種類、廃止する版が指定されたものの扱い、overrideで指定を変えるとV3706になること。

## 関連
[experimental](experimental.md) ／ [available](available.md) ／ [PublishCompatibilityRules](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
