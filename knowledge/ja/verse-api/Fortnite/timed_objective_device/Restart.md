# timed_objective_device.Restart

> 要約: `Agent` をこのデバイスと操作したユーザーとして、目標を再開始（リスタート）する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restarts the objective with `Agent` acting as the user the interacted this device.
Restart<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 既定の設定では Restart(P) で RestartedEvent が届かず、Complete の後の Begin(P)・End(P) でも BeganEvent・EndedEvent が届かなかった（Complete の後は止まったままの可能性）。Begin→Pause→Resume→Complete の各イベントは 1 回ずつ届く
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Begin → Pause → Resume → Hide → Show → Restart → Complete → Begin → End → Disable → Begin → Enable。イベントの累計` → `| begin: began=1 ended=0 paused=0 resumed=0 restart=0 comp=0 | pause: began=1 ended=0 paused=1 resumed=0 restart=0 comp=0 | resume: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | hide: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | show: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | restart: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | complete: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | begin2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | disable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | beginOff: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | enable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 `
- 片側だけ確認（v44.00 実機）: 進行中に Restart を呼んでも RestartedEvent は出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

restart_example := class(creative_device):
    @editable
    Device:timed_objective_device = timed_objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Restart(Agent)
```
