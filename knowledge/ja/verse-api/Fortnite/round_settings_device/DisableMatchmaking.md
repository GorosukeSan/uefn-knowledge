# round_settings_device.DisableMatchmaking

> 要約: プレイヤーがこのアイランドへマッチメイキングで参加できないようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
DisableMatchmaking<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- マッチメイキングが有効な公開済みゲームにのみ適用される。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablematchmaking_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableMatchmaking()
```
