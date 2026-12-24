# analytics_device

> 要約: 「ここまで進んだ」「これを使った」といった出来事を、分析用に記録するデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
どこで遊ぶのをやめる人が多いか、どの武器がよく使われるかなど、公開した島の様子を後から知りたいときに使います。ゲームの中の得点や進行には影響しません。島全体の数字の見方は[Creator Portalの分析](../../../uefn/04_Gameplay_Platform/CreatorPortalAnalyticsAndCommunities.md)にあります。

## 使い方
次の例は、ステージ1をクリアした人を、1人につき1回だけ記録します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

stage_clear_report_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    StageClearAnalytics:analytics_device = analytics_device{}

    var HasReported:[agent]logic = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if:
                Agent := MaybeAgent?
                not HasReported[Agent]
                set HasReported[Agent] = true
            then:
                StageClearAnalytics.Submit(Agent)
```

`Submit`に渡せるのは人だけです。「ステージ2」や「ボスを倒した」も記録したい場合は、記録したい出来事ごとにデバイスを分けて置き、「イベント名」（*Event Name*）にそれぞれ別の名前を付けます。集計は、この名前ごとにCreator Portalで見られます。

1人1回に絞っているのは、何度もゴールを踏んだ人の分で数が膨らむと、「何人が到達したか」が分からなくなるためです。回数を知りたい出来事なら、絞らずに毎回呼びます。

## 宣言
```verse
# Used to track `agent` events used to generate analytics.
analytics_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Submits an event for `Agent`.
    Submit<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Submit` | 渡した人の出来事として記録を送る。 |
