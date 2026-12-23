# fort_round_manager

> 要約: シミュレーションエンティティ上にあるラウンドマネージャーが実装するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# This interface is implemented by the round manager living on the simulation entity.
fort_round_manager<native><public> := interface<epic_internal>:
    # Subscribed callbacks will be invoked in two scenarios:
    #  - When a new Fortnite round starts
    #  - If a round is ongoing, your callback will be invoked immediately
    # Upon the round ending, all callbacks will be canceled
    SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable

    # Subscribed callbacks will be invoked when a Fortnite round ends
    SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable

    # The current round number.
    #  - Starts at 0 before the first round begins.
    #   - Increments by 1 when a round starts, the value is already updated
    #  when SubscribeRoundStarted callbacks are invoked.
    #   - Retains its value between rounds - it is not reset when a round ends.
    #  - Resets to 0 when the game ends (after the final RoundEndEvent fires
    #   and before the EndGameEvent fires).
    var RoundNumber<public>:int
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RoundNumber` | `var RoundNumber<public>:int` | The current round number. - Starts at 0 before the first round begins. - Increments by 1 when a round starts, the value is already updated when SubscribeRoundSt |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SubscribeRoundStarted](SubscribeRoundStarted.md) | Subscribed callbacks will be invoked in two scenarios: - When a new Fortnite round starts - If a round is ongoing, your |
| [SubscribeRoundEnded](SubscribeRoundEnded.md) | Subscribed callbacks will be invoked when a Fortnite round ends |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
