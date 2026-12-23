# vfx_creator_device.RemoveFromAll

> 要約: すべての `agent` からエフェクトを切り離し、デバイスの位置で再生を続ける。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
RemoveFromAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `BeginForAll → RemoveFromAll` → `no error`
<!-- CHK:BEGIN -->

## 注意点
- *Stick to Player* が有効な場合のみ有効。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removefromall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveFromAll()
```
