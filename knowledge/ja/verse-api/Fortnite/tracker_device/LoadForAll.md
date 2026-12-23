# tracker_device.LoadForAll

> 要約: 有効なすべての `agent` の追跡中の進捗を読み込む。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
LoadForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- *Use Persistence* が *Use* のときのみ有効。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

loadforall_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.LoadForAll()
```
