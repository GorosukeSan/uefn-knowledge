# water_device.BeginVerticalFilling

> 要約: ボリューム内の水を縦方向に増やし始める。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts vertically filling the water in the volume.
BeginVerticalFilling<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `Emptying → 8 秒 → Filling → 8 秒 → Emptying → Stop → Resume → Disable → Filling → Enable → Reset。イベントの累計` → `| empty8: enter=0 exit=0 filled=0 emptied=1 | fill8: enter=0 exit=0 filled=1 emptied=1 | empty: enter=0 exit=0 filled=1 emptied=2 | stop: enter=0 exit=0 filled=1 emptied=2 | resume: enter=0 exit=0 filled=1 emptied=2 | offFill: enter=0 exit=0 filled=1 emptied=2 | on: enter=0 exit=0 filled=1 emptied=2 | reset: enter=0 exit=0 filled=1 emptied=2 `
- v44.00: 水が空のときに呼ぶと、満ち切ったところで VerticalFillingCompletedEvent が 1 回出る。無効の間に呼ぶと出ない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

beginverticalfilling_example := class(creative_device):
    @editable
    Device:water_device = water_device{}

    OnBegin<override>()<suspends>:void =
        Device.BeginVerticalFilling()
```
