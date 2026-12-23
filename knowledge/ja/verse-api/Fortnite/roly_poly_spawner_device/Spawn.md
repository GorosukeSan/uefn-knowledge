# roly_poly_spawner_device.Spawn

> 要約: ローリーポリーを今すぐスポーンする。すでにアクティブなものがいれば先に解除してからスポーンする。スポナーが無効の場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a Roly Poly now. If one is active, dismiss it first, then spawn.
# If the spawner is disabled, this call does nothing.
Spawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
