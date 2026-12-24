# offer

> 要約: プレイヤーにエンタイトルメントを販売するためのオファーを表す抽象クラス。`entitlement_offer` と `bundle_offer` がある。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Price` `@editable` | `Price<native><public>:price_dimension` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMinPurchaseAge](GetMinPurchaseAge.md) | オファーの提供を地域や最低年齢で制限するために上書きするメソッド。国コード・地域コード・プラットフォームを受け取り、その地域での最低購入年齢を返す。販売を許可しない場合は失敗する（`<decides>`）。 |

## 注意点
- `<internal>` のためユーザーコードからは直接作れない。引数や変数の型としては書ける。
- `Price` の金額は、`price_vbucks[Item.Price]` でキャストして [GetPriceVBucks](../Marketplace/GetPriceVBucks.md) に渡すと読める（v44.10）。

## 関連
- [price_vbucks](../price_vbucks/README.md)
