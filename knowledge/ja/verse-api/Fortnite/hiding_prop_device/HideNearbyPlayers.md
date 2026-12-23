# hiding_prop_device.HideNearbyPlayers

> 要約: 隠れ場所から`DistanceInMeters`メートル以内にいるプレイヤーを隠し、隠れた`[]player`を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides all players within the provided meters of a hiding prop.
# Returns an array of all players that were hidden.
# This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
HideNearbyPlayers<public>(DistanceInMeters:float):[]player = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `MaxNumberOfOccupants`を超える人数は隠せない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 隠れ場所から`DistanceInMeters`メートル以内にいるプレイヤーを隠し、隠れた`[]player`を返す。
hidenearbyplayers_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}

    OnBegin<override>()<suspends>:void =
        Players := Target.HideNearbyPlayers(15.0)
        Print("HideNearbyPlayers: {Players.Length} 人")
```
