# water_device.BeginVerticalEmptying

> 要約: ボリューム内の水を縦方向に減らし始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts vertically emptying the water in the volume.
BeginVerticalEmptying<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Emptying → 8 秒 → Filling → 8 秒 → Emptying → Stop → Resume → Disable → Filling → Enable → Reset。イベントの累計` → `| empty8: enter=0 exit=0 filled=0 emptied=1 | fill8: enter=0 exit=0 filled=1 emptied=1 | empty: enter=0 exit=0 filled=1 emptied=2 | stop: enter=0 exit=0 filled=1 emptied=2 | resume: enter=0 exit=0 filled=1 emptied=2 | offFill: enter=0 exit=0 filled=1 emptied=2 | on: enter=0 exit=0 filled=1 emptied=2 | reset: enter=0 exit=0 filled=1 emptied=2 `
- 片側だけ確認（v44.00 実機）: 満ちた状態から呼ぶと、既定の大きさでは 1 秒以内に VerticalEmptyingCompletedEvent が出た（2 回目）。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

beginverticalemptying_example := class(creative_device):
    @editable
    Device:water_device = water_device{}

    OnBegin<override>()<suspends>:void =
        Device.BeginVerticalEmptying()
```
