# Marketplace.GetPriceVBucks

> 要約: `price_vbucks`のV-Bucks価格を`float`で返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Marketplace`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GetPriceVBucks<public>(P:(/Fortnite.com/Marketplace:)price_vbucks):float = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@deprecated {Message := "Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(/UnrealEngine.com/Marketplace:)MakePriceVBucks(100) / (-5) を Fortnite と UnrealEngine の両方の GetPriceVBucks で読む` → `100: fn=100.000000 ue=100.000000 | -5: fn=-5.000000 ue=-5.000000`

## 注意点
- 非推奨：`/UnrealEngine.com/Marketplace`モジュールの同名のものを使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

getpricevbucks_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Price := MakePriceVBucks(500.0)
        Print("価格 {GetPriceVBucks(Price)} V-Bucks")
```
