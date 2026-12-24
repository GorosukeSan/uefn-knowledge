# attribute_evaluator_device

> 要約: プレイヤーが条件（撃破数やスコアなど）を満たしているかを調べ、合格と不合格に分けて知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「10人倒した人だけが通れる門」のような条件を、エディタの設定だけで決めたいときに使います。条件を後から変えてもコードは直さずに済みます。条件がVerseの変数にあるなら、`if`で書くほうが素直です。

## 使い方
`EvaluateAgent`で調べる人を渡すと、結果が`PassEvent`か`FailEvent`に届きます。次の例は、扉のボタンを押した人が条件を満たしていれば奥へ通し、足りなければ知らせます。

デフォルトの条件はどれも0以上なので、置いたままでは全員が合格します。撃破数で分けるなら「最小プレイヤー撃破数」（*Min Player Eliminations*）に10のように入れます。スコアなら「プレイヤー統計データの最小値」（*Min Player Stat*）です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

veteran_door_device := class(creative_device):

    @editable
    DoorButton:button_device = button_device{}

    @editable
    Evaluator:attribute_evaluator_device = attribute_evaluator_device{}

    @editable
    RoomTeleporter:teleporter_device = teleporter_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DeniedText<localizes>:message = "まだ条件を満たしていません"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DoorButton.InteractedWithEvent.Subscribe(OnPressed)
            Evaluator.PassEvent.Subscribe(OnPassed)
            Evaluator.FailEvent.Subscribe(OnFailed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Evaluator.EvaluateAgent(Agent)

    OnPassed(Agent:agent):void =
        RoomTeleporter.Teleport(Agent)

    OnFailed(Agent:agent):void =
        HUDMessage.Show(Agent, DeniedText)
```

`EvaluateAgent`は値を返さず、結果はイベントで届きます。イベントには調べた人が入っているので、何人かが続けて押しても、誰の結果かを取り違えません。同じデバイスを2か所の扉で使うと、どちらの扉の結果かは分からないので、場所ごとに1台置きます。

[trigger_base_device](../trigger_base_device/README.md)を継承しているため、`Enable`と`Disable`のほか、使える回数の`SetMaxTriggerCount`（0〜20、0は無制限）や、次に使えるまでの`SetResetDelay`も呼べます。

## 宣言
```verse
# Evaluates attributes for `agent` when signaled from other devices. Acts as branching logic, checking whether the `agent` associated with the signal passes all of the tests setup in this device, then sends a signal on either `PassEvent` or `FailEvent`.
attribute_evaluator_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when the `agent` from `EvaluateAgent` passes the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    PassEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` from `EvaluateAgent` fails the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    FailEvent<public>:listenable(agent) = external {}

    # Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), and fires either the `PassEvent` or `FailEvent` accordingly.
    EvaluateAgent<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PassEvent` | `listenable(agent)` | 条件を満たしていたときに届く。`EvaluateAgent`に渡した人が入る。 |
| `FailEvent` | `listenable(agent)` | 条件を満たしていなかったときに届く。`EvaluateAgent`に渡した人が入る。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EvaluateAgent` | その人が条件を満たすかを調べ、どちらかのイベントを出す。 |

## 関連
- [共通の関数（trigger_base_device）](../trigger_base_device/README.md)
