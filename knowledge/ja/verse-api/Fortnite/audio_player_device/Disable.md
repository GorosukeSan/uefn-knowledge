# audio_player_device.Disable

> 要約: このデバイスを無効にする。他のデバイスからのトリガーを受け付けなくなり、再生中の音声も止まる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device. No longer allows this device to be triggered from other linked devices (i.e. triggers) and will stop any currently playing audio.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → Play(P) → 0.3 秒 → Stop(P) → Hide → Show → Unregister(P) → UnregisterAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを無効にする。他のデバイスからのトリガーを受け付けなくなり、再生中の音声も止まる。
disable_example := class(creative_device):
    @editable
    Target:audio_player_device = audio_player_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
