# offer
> 要約: 売り物すべての元になる型です。値段（`Price`）を持ち、買える年齢や地域を商品ごとに制限できます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
この型は直接作れません。1つの権利を売る[entitlement_offer](../entitlement_offer/README.md)か、まとめて売る[bundle_offer](../bundle_offer/README.md)を派生して商品を作ります。

`offer`という名前を書くのは、どちらの商品も受け取る関数や、商品の一覧`[]offer`を持つときです。

## 使い方
### 買える年齢と地域を決める
`GetMinPurchaseAge`をオーバーライドすると、その地域で買える最低の年齢を返せます。失敗させた地域では、その商品を売りません。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# 商品のクラスをここから派生させると、同じ決まりが全商品に効く
age_limited_offer<public> := class<abstract>(entitlement_offer):

    GetMinPurchaseAge<override>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int =
        # 売らない国では失敗させる
        CountryCode <> "BE"
        if (CountryCode = "JP"):
            18
        else:
            0
```

最後の`0`が大事です。日本の行だけを書いて終わると、ほかの国では関数が失敗し、**日本でしか売られない商品**になります。オーバーライドしなければ、どの地域でも0が返ります（v44.00）。

`SubdivisionCode`は州や県のコードで、分からない地域では空の文字列が届きます。決めた年齢がその地域で確かめられる年齢より高いと、商品は出ません。

### 値段を画面に出す
`Price`の型は`price_dimension`なので、数として読むには`price_vbucks[Item.Price]`でキャストして`GetPriceVBucks`に渡します（[price_vbucks](../price_vbucks/README.md)）。画面用に別の数を持つと、値段を変えたときに食い違います。

## 宣言
```verse
# Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
offer<native><public> := class<abstract><castable><internal>(has_icon, has_description):
    @editable
    Price<native><public>:price_dimension

    # Override this method to restrict availability of an offer in certain regions and minimum ages.
    #
    # Parameters:
    #     CountryCode: ISO-3166-1 A-2 code for the country, dependent territories, or special
    #                  area of geographical interest
    #     SubdivisionCode: ISO-3166-2 code (excluding Country Code portion) for the subdivision
    #                  within a country, dependent territory, or special area of geographical interest.
    #                  If subdivision information is unavailable for players in a region SubdivisionCode
    #                  will be an empty string.
    #     PlatformFamily: Android, iOS, macOS, Nintendo, PlayStation, Windows, Xbox, Luna, GeForceNow
    #
    # Returns:
    #     Fails if sale of this offer should not be allowed in this (CountryCode, SubdivisionCode)
    #     Minimum age of purchase in this (CountryCode, SubdivisionCode).
    #     If minimum age is higher than the highest available age by region the offer will not be made
    GetMinPurchaseAge<native_callable><public>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Price` | `price_dimension` | 値段。`MakePriceVBucks`で作る。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetMinPurchaseAge` | その地域で買える最低の年齢を返す。失敗させると、その地域では売らない。オーバーライドして使う。 |

## 関連
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
