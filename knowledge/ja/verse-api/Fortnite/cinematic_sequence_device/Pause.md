# cinematic_sequence_device.Pause

> 要約: シーケンスを一時停止する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Pauses the sequence.
Pause<public>():void = external {}

# Pauses the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Pause<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → Pause → 0.5 秒後の位置` → `atPause=NaN 0.5sLater=NaN`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスを一時停止する。`Agent` を指定するオーバーロードもある。
pause_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Pause()
```
