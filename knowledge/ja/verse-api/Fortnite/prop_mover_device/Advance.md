# prop_mover_device.Advance

> 要約: プロップの以前の移動を無視して、このデバイスの既定設定に基づいてプロップを前方へ動かす。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement.
Advance<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → 0.3 秒 → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Begin → 1 秒 → End → Disable → Begin → Enable → Begin → Reverse → Advance → Reset。各段の後のイベントの累計` → `| begin: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | end: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | beginWhileOff: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | begin2: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | reverse: en=1 dis=1 began=0 ended=0 fin=0 mode=1 | advance: en=1 dis=1 began=0 ended=0 fin=0 mode=2 | reset: en=1 dis=1 began=0 ended=0 fin=0 mode=2 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

advance_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        # 以前の移動を無視して、既定の設定で前へ動かす。
        Device.Advance()
```
