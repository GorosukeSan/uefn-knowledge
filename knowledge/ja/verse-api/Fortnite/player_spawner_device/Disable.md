# player_spawner_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `プレイヤーの位置 → SpawnPlayer(P) → 1 秒 → 位置と装置との距離 → Disable → Enable` → `before dist=102.987723 after dist=116.122606 sameChar=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:player_spawner_device = player_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
