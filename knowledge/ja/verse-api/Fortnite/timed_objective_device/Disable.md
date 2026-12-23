# timed_objective_device.Disable

> 要約: `Agent` に対して目標を無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables the objective for `Agent`.
Disable<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Begin → Pause → Resume → Hide → Show → Restart → Complete → Begin → End → Disable → Begin → Enable。イベントの累計` → `| begin: began=1 ended=0 paused=0 resumed=0 restart=0 comp=0 | pause: began=1 ended=0 paused=1 resumed=0 restart=0 comp=0 | resume: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | hide: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | show: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | restart: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | complete: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | begin2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | disable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | beginOff: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | enable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:timed_objective_device = timed_objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に対して目標を無効にする。
        Device.Disable(Agent)
```
