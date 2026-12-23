# offer.GetMinPurchaseAge

> 要約: オファーの提供を地域や最低年齢で制限するために上書きするメソッド。国コード・地域コード・プラットフォームを受け取り、その地域での最低購入年齢を返す。販売を許可しない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Override this method to restrict availability of an offer in certain regions and minimum ages.
# 
# Parameters:
# CountryCode: ISO-3166-1 A-2 code for the country, dependent territories, or special
# area of geographical interest
# SubdivisionCode: ISO-3166-2 code (excluding Country Code portion) for the subdivision
# within a country, dependent territory, or special area of geographical interest.
# If subdivision information is unavailable for players in a region SubdivisionCode
# will be an empty string.
# PlatformFamily: Android, iOS, macOS, Nintendo, PlayStation, Windows, Xbox, Luna, GeForceNow
# 
# Returns:
# Fails if sale of this offer should not be allowed in this (CountryCode, SubdivisionCode)
# Minimum age of purchase in this (CountryCode, SubdivisionCode).
# If minimum age is higher than the highest available age by region the offer will not be made
GetMinPurchaseAge<native_callable><public>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `override していない offer と、JP だけ 18 を返す override の offer で GetMinPurchaseAge` → `base JP=0 US-CA=0 empty=0 | override JP=18 US-CA=fail empty=fail`

## 注意点
- 最低年齢が地域ごとの最高年齢より高い場合、そのオファーは提供されない。

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

MinAge(Item:offer)<computes>:?int =
    # 地域とプラットフォームごとの最小購入年齢
    if (Age := Item.GetMinPurchaseAge[ "JP", "", "PC"]):
        option{Age}
    else:
        false
```
