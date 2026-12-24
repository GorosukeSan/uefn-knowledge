# shooting_range_target_device

> 要約: 起き上がったり倒れたりする、射撃の的です。当たったことや、中心に当たったことを知らせてくれます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
的当てのミニゲームや、撃つと扉が開くスイッチに使います。公式ドキュメントには「ターゲット ダミー」（*Target Dummy*）の名前で載っています。レールの上を動く的にしたいなら[shooting_range_target_track_device](../shooting_range_target_track_device/README.md)です。

## 使い方
的をランダムに1枚ずつ起こし、倒れる前に撃てたら数えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

target_gallery_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Targets:[]shooting_range_target_device = array{}

    @editable
    ShowSeconds:float = 1.5

    @editable
    ResultMessage:hud_message_device = hud_message_device{}

    ScoreText<localizes>(Score:int):message = "命中 {Score}"

    OnBegin<override>()<suspends>:void =
        for (Target : Targets):
            Target.PopDown()
        StartButton.InteractedWithEvent.Await()
        var Score:int = 0
        for (Turn := 1..20, Target := Shuffle(Targets)[0]):
            IsHit := ShowTarget(Target)
            if (IsHit?):
                set Score += 1
        ResultMessage.SetText(ScoreText(Score))
        ResultMessage.Show()

    # 時間内に撃てたら true を返す
    ShowTarget(Target:shooting_range_target_device)<suspends>:logic =
        Target.PopUp()
        IsHit := race:
            block:
                Target.HitEvent.Await()
                true
            block:
                Sleep(ShowSeconds)
                false
        Target.PopDown()
        Sleep(0.5)
        IsHit
```

デフォルトでは、倒れた的が2秒後に自分で起き上がります。例のように起こす順番をコードで決めるなら、詳細パネルの「リセット タイムの種類」（*Reset Time Type*）と「ポップ アップ遅延の種類」（*Pop Up Delay Type*）を、どちらも*Never*にしておきます。

`PopUp`で起き上がり、`PopDown`で倒れます。`HopUp`と`HopDown`は、起きている的を少しだけ上下にずらし、狙いにくくする関数です。

当たりのイベントは3種類あります。どこかに当たれば`HitEvent`、中心なら`BullseyeHitEvent`、倒れるだけのダメージがたまると`KnockdownEvent`です。1つの的で点を付けるイベントは、どれか1つに決めておきます。いくつも点につなぐと、1発で重ねて入るおそれがあります。

どのイベントも、撃った人は渡しません。1人用ならそのまま使えますが、対戦で得点を分けるなら、的のある場所や順番で人を決めておく必要があります。

## 宣言
```verse
# A single customizable pop up target that can be hit by `agent`s to trigger various events.
shooting_range_target_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the target is hit in the bullseye area.
    BullseyeHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by an `agent`.
    HitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target takes enough damage to get knocked down.
    KnockdownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves up slightly, making it harder to hit.
    HopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves down slightly, making it harder to hit.
    HopDownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from laying flat to standing upright.
    PopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from standing upright to laying flat.
    PopDownEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the target to its initial settings.
    (/Fortnite.com/Devices/shooting_range_target_device:)Reset<public>():void = external {}

    # Moves an active (standing upright) target up slightly, in an effort to make it harder to hit.
    HopUp<public>():void = external {}

    # Moves an active (standing upright) target down slightly, in an effort to make it harder to hit.
    HopDown<public>():void = external {}

    # Causes a target to transition from lying flat (inactive) to standing upright (active).
    PopUp<public>():void = external {}

    # Causes a target to transition from standing upright (active) to lying flat (inactive).
    PopDown<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BullseyeHitEvent` | `listenable(tuple())` | 中心に当たったときに届く。 |
| `HitEvent` | `listenable(tuple())` | 当たったときに届く。 |
| `KnockdownEvent` | `listenable(tuple())` | ダメージがたまって倒れたときに届く。 |
| `HopUpEvent` | `listenable(tuple())` | 少し上へずれたときに届く。 |
| `HopDownEvent` | `listenable(tuple())` | 少し下へずれたときに届く。 |
| `PopUpEvent` | `listenable(tuple())` | 起き上がったときに届く。 |
| `PopDownEvent` | `listenable(tuple())` | 倒れたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Reset` | 始めの状態に戻す。 |
| `HopUp` | 起きている的を、少し上へずらす。 |
| `HopDown` | 起きている的を、少し下へずらす。 |
| `PopUp` | 的を起こす。 |
| `PopDown` | 的を倒す。 |

## 関連
- [的当てゲーム（learn.gorosuke.net）](https://learn.gorosuke.net/mini-game/basic/shooting-range/)
