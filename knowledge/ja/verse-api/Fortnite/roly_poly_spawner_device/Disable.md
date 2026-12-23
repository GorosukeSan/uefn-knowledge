# roly_poly_spawner_device.Disable

> 要約: スポナーを無効にし、（`DismissOnDisabled` が `true` なら）アクティブなローリーポリーを解除して、以降のスポーンを止める。保留中のリスポーンタイマーもキャンセルされる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the spawner: dismiss the active Roly Poly (if 'DismissOnDisabled' is true) and prevent any further spawns.
# Any pending respawn timers are cancelled.
Disable<override>():void = external {}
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

disable_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
