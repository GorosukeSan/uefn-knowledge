# prop_mover_device.Enable

> 要約: このデバイスを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables this device.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → 0.3 秒 → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Enable を 2 回・Disable を 2 回続けて呼んだときの EnabledEvent・DisabledEvent の累計` → `| enable: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | enable2: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | disable2: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable3: en=1 dis=1 began=0 ended=0 fin=0 mode=0 `
- 片側だけ確認（v44.00 実機）: EnabledEvent・DisabledEvent は状態が変わったときだけ出る。有効なデバイスへの Enable、無効なデバイスへの Disable の 2 回目では出ない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
