# vfx_spawner_device.Restart

> 要約: VFX を再起動する。バースト VFX の場合はトリガーする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restarts the VFX. Triggers the VFX if it's Burst VFX.
Restart<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Restart → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

restart_example := class(creative_device):
    @editable
    Device:vfx_spawner_device = vfx_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # バーストの VFX を再生し直す。
        Device.Restart()
```
