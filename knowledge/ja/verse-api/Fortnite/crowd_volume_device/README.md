# crowd_volume_device

> 要約: 範囲の中に、声援を送る観客を出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
スタジアムの客席やゴールの演出に使います。観客の密度や並び方は設定で決め、Verseでできるのは有効と無効の切り替えだけです。

## 使い方
デフォルトの範囲は縦・横・高さとも1タイルなので、客席に合わせて広げておきます。次の例は、ゴールすると10秒だけ観客が現れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_crowd_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Crowd:crowd_volume_device = crowd_volume_device{}

    @editable
    CheerSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        # 置いたままだと、始まりから観客が出ている
        Crowd.Disable()
        loop:
            GoalTrigger.TriggeredEvent.Await()
            Crowd.Enable()
            Sleep(CheerSeconds)
            Crowd.Disable()
```

始めに`Disable`を呼ぶのは、デフォルトで有効になっているためです。観客が沸いている間に次のゴールが入っても、時間は延びません。

## 宣言
```verse
# Spawns a crowd to cheer you on.
crowd_volume_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 観客を出す。 |
| `Disable` | 観客を消す。 |
