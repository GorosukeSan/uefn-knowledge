# cinematic_sequence_device.TogglePause

> 要約: `Play` と `Stop` を切り替える。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `Play` and `Stop`.
TogglePause<public>():void = external {}

# Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
TogglePause<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → TogglePause → 0.3 秒 → TogglePause → 0.3 秒` → `toggle1=NaN->NaN (0.3s) toggle2 after0.3s=NaN`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Play` と `Stop` を切り替える。`Agent` を指定するオーバーロードもある。
togglepause_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.TogglePause()
```
