# dance_mannequin_device

> 要約: 踊るキャラクターのホログラムを映すデバイスです。プレイヤーの見た目とエモートを映すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ロビーのにぎやかしや、勝った人を映すお立ち台に使います。話しかけられる登場人物が欲しいなら[character_device](../character_device/README.md)です（選び方もそちらにあります）。

## 使い方
次の例は、ゴールした人の姿を30秒間だけお立ち台に映します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

winner_podium_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Podium:dance_mannequin_device = dance_mannequin_device{}

    @editable
    ShowSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if (Winner := MaybeAgent?):
                Podium.ActivateSkinAndEmoteCapture(Winner)
                Sleep(ShowSeconds)
                Podium.DeactivateSkinAndEmoteCapture()
                Podium.ActivateDefaultPreset()
```

`ActivateSkinAndEmoteCapture(Agent)`を呼ぶと、その人のスキンとエモートで踊ります。`DeactivateSkinAndEmoteCapture`で写すのをやめ、続けて`ActivateDefaultPreset`を呼んで、普段の踊りに戻しています。

キャラクターと踊りの組み合わせは、設定に3つまで用意できます。デフォルトでは3つとも同じ内容なので、`ActivatePreset2`や`ActivatePreset3`で見た目を変えたい場合は、先に設定を変えておきます。

## 宣言
```verse
# Used to project a hologram of a character performing dance emotes.
dance_mannequin_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates the hologram using *Default Preset* options.
    ActivateDefaultPreset<public>():void = external {}

    # Activates the hologram using *Preset 2* options.
    ActivatePreset2<public>():void = external {}

    # Activates the hologram using *Preset 3* options.
    ActivatePreset3<public>():void = external {}

    # Activates the hologram using `Agent`'s skin and emotes.
    ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}

    # Deactivates the hologram.
    DeactivateSkinAndEmoteCapture<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `ActivateDefaultPreset` | *Default Preset*の設定で映す。 |
| `ActivatePreset2` | *Preset 2*の設定で映す。 |
| `ActivatePreset3` | *Preset 3*の設定で映す。 |
| `ActivateSkinAndEmoteCapture` | 渡した人のスキンとエモートで映す。 |
| `DeactivateSkinAndEmoteCapture` | 人のスキンとエモートを写すのをやめる。 |
