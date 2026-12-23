# prop_mover_device.Begin

> 要約: プロップの移動を開始する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begins the prop moving.
Begin<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → 0.3 秒 → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Begin → 1 秒 → End → Disable → Begin → Enable → Begin → Reverse → Advance → Reset。各段の後のイベントの累計` → `| begin: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | end: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | beginWhileOff: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | begin2: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | reverse: en=1 dis=1 began=0 ended=0 fin=0 mode=1 | advance: en=1 dis=1 began=0 ended=0 fin=0 mode=2 | reset: en=1 dis=1 began=0 ended=0 fin=0 mode=2 `
- 片側だけ確認（v44.00 実機）: 動かす小道具がつながっていない prop mover では、Begin・End を呼んでも BeganEvent・EndedEvent は出ない。Reverse・Advance では MovementModeChangedEvent だけが出る。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

begin_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.Begin()
```
