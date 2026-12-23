# chair_device.Eject

> 要約: チェアに座っている `agent` を排出する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Ejects any `agent` currently in the chair.
Eject<public>():void = external {}

# Makes `Agent` exit this chair if they are currently in the chair.
Eject<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェアに座っている `agent` を排出する。`Agent` を指定するオーバーロードもある。
eject_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Eject()
```
