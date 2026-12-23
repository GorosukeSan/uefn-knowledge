# hiding_prop_device.EjectHiddenPlayer

> 要約: 指定した`Player`をこの隠れ場所から追い出す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Eject a specific player from this hiding prop.
EjectHiddenPlayer<public>(Player:player)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定した`Player`をこの隠れ場所から追い出す。失敗することがある（`<decides>`）。
ejecthiddenplayer_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (Target.EjectHiddenPlayer[Player]):
                Print("EjectHiddenPlayer が成功した")
            else:
                Print("EjectHiddenPlayer が失敗した")
```
