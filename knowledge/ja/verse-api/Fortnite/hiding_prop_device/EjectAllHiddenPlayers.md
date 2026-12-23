# hiding_prop_device.EjectAllHiddenPlayers

> 要約: この隠れ場所に隠れているすべてのプレイヤーを追い出し、追い出した`[]player`を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Eject all players hiding in this hiding prop.
# Returns an array of all players that were ejected.
EjectAllHiddenPlayers<public>():[]player = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# この隠れ場所に隠れているすべてのプレイヤーを追い出し、追い出した`[]player`を返す。
ejectallhiddenplayers_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}

    OnBegin<override>()<suspends>:void =
        Players := Target.EjectAllHiddenPlayers()
        Print("EjectAllHiddenPlayers: {Players.Length} 人")
```
