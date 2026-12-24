# hud_controller_device

> 要約: 体力バーやミニマップなど、画面の標準の表示を、チームやクラスごとに隠したり出したりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「鬼のチームだけミニマップを隠す」のように、隠す物と相手を詳細パネルで決めて、有効・無効で切り替えたいときに使います。隠す表示そのものはVerseから選べません。

プレイヤー1人ずつ、場面ごとに違う物を隠したいなら、`fort_hud_controller`を使います。戻すときの注意も含めて[標準HUDの表示制御](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)にまとめてあります。

## 使い方
Verseから変えられるのは「誰に効かせるか」です。妨害装置を使った人のチームの表示を、10秒だけこのデバイスの設定に変えてみます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hud_jammer_device := class(creative_device):

    @editable
    JammerButton:button_device = button_device{}

    # 隠す表示を詳細パネルで選んでおく
    @editable
    HudController:hud_controller_device = hud_controller_device{}

    @editable
    JamSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        HudController.Disable()
        loop:
            Agent := JammerButton.InteractedWithEvent.Await()
            HudController.UpdateAffectedTeam(Agent)
            HudController.Enable()
            Sleep(JamSeconds)
            HudController.Disable()
            HudController.ResetAffectedTeam()
```

`UpdateAffectedTeam`に渡すのはチームの番号ではなく、そのチームに入っている人です。クラスで分けるときは`UpdateAffectedClass`を使います。書き換えた対象は残るので、使い終わったら`ResetAffectedTeam`か`ResetAffectedClass`で、詳細パネルの値に戻しておきます。

## 宣言
```verse
# Used to show or hide parts of the HUD for players or teams. Use this with other devices such as the `hud_message_device`, `map_indicator_device`, and `billboard_device` to control exactly how much information players can see during a game, as well as how and when they see that information.
hud_controller_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the *Affected Class* option to `Agent`'s class.
    UpdateAffectedClass<public>(Agent:agent):void = external {}

    # Sets the *Affected Team* option to `Agent`'s team.
    UpdateAffectedTeam<public>(Agent:agent):void = external {}

    # Resets the *Affected Class* option to its starting value.
    ResetAffectedClass<public>():void = external {}

    # Resets the *Affected Team* option to its starting value.
    ResetAffectedTeam<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `UpdateAffectedClass` | 効かせる相手を、渡した人のクラスにする。 |
| `UpdateAffectedTeam` | 効かせる相手を、渡した人のチームにする。 |
| `ResetAffectedClass` | 効かせるクラスを、始めの値に戻す。 |
| `ResetAffectedTeam` | 効かせるチームを、始めの値に戻す。 |

## 関連
- [標準HUDの表示制御](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)
