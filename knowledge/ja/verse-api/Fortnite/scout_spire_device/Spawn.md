# scout_spire_device.Spawn

> 要約: スパイアをスポーンして、表示とコリジョンを有効にする。すでにスポーン済みか破壊済みの場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed.
Spawn<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
