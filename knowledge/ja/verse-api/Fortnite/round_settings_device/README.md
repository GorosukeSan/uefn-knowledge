# round_settings_device

> 要約: ラウンドの始まりを知らせ、勝ったチームを決めてラウンドを終わらせ、途中参加の受け付けも切り替えられるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
撃破数や時間ではなく、「先にゴールした人の勝ち」のように自分の条件でラウンドを終わらせたいときに使います。勝たせるチームが人ではなくデバイスで決まっているなら、[team_settings_and_inventory_device](../team_settings_and_inventory_device/README.md)の`EndRound()`が書きやすいです。ゲーム全体を終わらせるときは[end_game_device](../end_game_device/README.md)を使います。

デバイスを置かずに始まりと終わりを受け取りたい場合は、`fort_round_manager`を使います（[ラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

## 使い方
次の例は、攻める側の誰かがゴールすれば攻めの勝ち、時間まで守り切れば守りの勝ちにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

attack_defend_device := class(creative_device):

    @editable
    RoundSettings:round_settings_device = round_settings_device{}

    @editable
    Goal:trigger_device = trigger_device{}

    # 守る側のチームを受け持つデバイス
    @editable
    Defenders:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    @editable
    LimitSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        RoundSettings.DisableEndRoundConditions()
        MaybeWinner := race:
            WaitGoal()
            WaitTimeout()
        if (Winner := MaybeWinner?):
            RoundSettings.EndRound(Winner)
        else:
            Defenders.EndRound()

    # 攻める側の人が踏むまで待つ
    WaitGoal()<suspends>:?agent =
        loop:
            MaybeAgent := Goal.TriggeredEvent.Await()
            if (Agent := MaybeAgent?, not Defenders.IsOnTeam[Agent]):
                return option{Agent}

    WaitTimeout()<suspends>:?agent =
        Sleep(LimitSeconds)
        false
```

最初に`DisableEndRoundConditions`を呼んで、島の設定にある終了条件を止めています。呼んだあとは自分で終わらせるまでラウンドが続くので、時間切れの側も必ず書いておきます。

`race`は先に終わったほうの値を返します。ゴールした人がいればその`agent`、時間切れなら`false`が入るので、最後の`if`だけで勝ちを分けられます。

### 途中参加を締め切る
`DisableMatchmaking`を呼ぶと、マッチメイキングで新しい人が入って来なくなります。勝負が決まりかけた最終ラウンドなどで使い、次の試合を始める前に`EnableMatchmaking`で戻します。効くのは、島の設定でマッチメイキングをオンにして公開した島だけなので、編集中のセッションでは確かめられません。

### ラウンドで内容を変える
今の番号は`RoundNumber`で読めます。エディタの「ラウンド」に番号を入れたデバイスは、その番号のラウンドのときだけ`RoundBeginEvent`を出します。ラウンドごとに別の仕掛けへつなぎたいときは、ラウンドの数だけ置く方法もあります（2023年8月に試した内容です）。

## 宣言
```verse
# Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
round_settings_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a game round starts.
    RoundBeginEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Enables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    EnableMatchmaking<public>():void = external {}

    # Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    DisableMatchmaking<public>():void = external {}

    # Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
    ToggleMatchmaking<public>():void = external {}

    # Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
    DisableEndRoundConditions<public>():void = external {}

    # Ends the round immediately with `Agent`'s team set as the winner of the round.
    EndRound<public>(Agent:agent):void = external {}

    # The current round number.
    var<internal> RoundNumber<public>:int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RoundBeginEvent` | `listenable(tuple())` | ラウンドが始まったときに届く。 |
| `RoundNumber` | `int` | 今のラウンドの番号。読み取り専用。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EndRound` | 渡した人のチームの勝ちで、すぐにラウンドを終わらせる。 |
| `DisableEndRoundConditions` | 終了条件をすべて止める。以後は`EndRound`かクリエイティブのイベントで終わらせる。 |
| `EnableMatchmaking` | マッチメイキングでの参加を受け付ける。 |
| `DisableMatchmaking` | マッチメイキングでの参加を止める。 |
| `ToggleMatchmaking` | 参加を受け付けるかどうかを入れ替える。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [参加とラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [ラウンド終了（learn.gorosuke.net）](https://learn.gorosuke.net/device/progress/round-end/)
