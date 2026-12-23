# cinematic_sequence_device.PlayReverse

> 要約: シーケンスを逆再生する。デバイスが *Everyone* に設定されている場合のみ動作する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Plays the sequence in reverse. This will only work when the device is set to *Everyone*
PlayReverse<public>():void = external {}

# Plays the sequence in reverse. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
PlayReverse<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `最後に置いて PlayReverse → 0.5 秒後の位置` → `start=NaN 0.5sAfterReverse=NaN`
<!-- CHK:BEGIN -->

## 注意点
- *Everyone* 設定のときのみ動作

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスを逆再生する。
playreverse_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.PlayReverse()
```
