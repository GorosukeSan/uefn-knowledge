# end_game_device

> 要約: 今のラウンドかゲーム全体を、好きなタイミングで終わらせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「ゴールした」「ボスを倒した」のように、島の設定の時間や得点では表せない終わり方に使います。ラウンドだけを終わらせてチームを勝ちにしたいなら、[round_settings_device](../round_settings_device/README.md)の`EndRound(Agent)`もあります。

## 使い方
終わらせるには`Activate(Agent)`を呼びます。`Agent`を渡さない形は無いので、ゴールした人など、きっかけになった人を渡します。

次の例は、最初にゴールした人の名前を3秒見せてから終わらせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_finish_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    @editable
    ResultSeconds:float = 3.0

    WinnerText<localizes>(Winner:agent):message = "{Winner}さんがゴール！"

    OnBegin<override>()<suspends>:void =
        Winner := AwaitWinner()
        MessageDevice.Show(WinnerText(Winner), ?DisplayTime := ResultSeconds)
        Sleep(ResultSeconds)
        EndGame.Activate(Winner)

    # agent の付いたゴールが来るまで待つ
    AwaitWinner()<suspends>:agent =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if (Agent := MaybeAgent?):
                return Agent
```

最初のゴールを`loop`と`Await`で待っているので、2人目以降がゴールしても処理は重なりません。トリガーがコードから`agent`なしで作動した場合は、次のゴールを待ち続けます。

ラウンドとゲームのどちらを終わらせるかは「終了の対象」（*What to End*）、誰を勝ちにするかは「勝っているチーム」（*Winning Team*）で決めます。渡した人のチームを勝ちにしたいなら、「勝っているチーム」を「起動するチーム」（*Activating Team*）に変えておきます。

## 動きと注意点
- `Activate`は、`if`の条件のような失敗コンテキストの中では呼べません。勝敗の判定を条件に書き、`Activate`は`then`の側に置きます。
- 「起動するチーム」を決めているときは、渡した人のチームが合わないと終わりません。

## 宣言
```verse
# Used to configure rules that can end the current round or game.
end_game_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
    Activate<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。 |
| `Activate` | ラウンドかゲームを終わらせる。「起動するチーム」を決めているときは、`Agent`のチームで判定する。 |

## 関連
- [先に決めた点を取った人の勝ちにする](../../../uefn/06_Samples/RoundScore.md)
- [勝ったチームを決めて終わらせる（learn.gorosuke.net）](https://learn.gorosuke.net/device/progress/round-end/)
