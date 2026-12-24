# objective
> 要約: 「5個集める」「地点を守る」のような、達成したかどうかを追える目標の基底クラスです。始まる、止まる、終わる、の流れを持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
数を数えるだけの目標なら、自分で派生を作る前に`progress_objective`を見てください。`RequiredProgress`を決めて`SetProgress`を呼べば、届いたところで自動的に終わります。

自分で派生を作るのは、終わる条件が数では表せないときや、始めてよい条件を付けたいときです。人が参加して報酬も受け取るなら、[quest](../quest/README.md)か`basic_quest`にします。

## 使い方
3種類の遺物を集めたら終わる目標です。同じ遺物は2回数えません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }

relic_kind := enum:
    Sun
    Moon
    Star

StartText<localizes>:message = "0 / 3"
RelicProgress<localizes>(Found:int, Goal:int):message = "{Found} / {Goal}"

relic_objective := class(objective):
    Goal:int = 3
    var Found:[]relic_kind = array{}
    var ProgressText:message = StartText

    GetProgress<override>()<reads>:message =
        ProgressText

    AddRelic(Kind:relic_kind):void =
        if:
            State <> objective_state.Complete
            not Found.Find[Kind]
        then:
            set Found += array{Kind}
            set ProgressText = RelicProgress(Found.Length, Goal)
            SignalProgressEvent()
            if (Found.Length >= Goal):
                Complete(succeed_objective_reason{})
```

`GetProgress`は画面に出すための`message`を返します。`<reads>`の関数なので、数を埋め込む文は中で組み立てられません。進めたときに作って、変数に入れておきます。進んだことを知らせる`SignalProgressEvent`は派生クラスの中からしか呼べないので、進める関数も目標の側に置きます。

## 状態の移り方
作った直後は`Inactive`です。`Activate`で`Active`、`Deactivate`で`Inactive`に戻り、`Complete`で`Complete`になります。

| 呼び方 | 結果（v44.00） |
| --- | --- |
| 動いている目標に`Activate` | エラー |
| 終わった目標に`Activate` | エラー。`Complete`のまま |
| 動いていない目標に`Deactivate` | エラー |
| 始めていない目標に`Complete` | 成功する |
| 終わった目標に`Complete` | もう一度成功し、`OnComplete`も再び呼ばれる |

最後の行が落とし穴です。`OnComplete`で報酬を配っていると、二重に渡ります。上の例のように、`State`が`Complete`でないことを確かめてから呼びます。

## 始める・止める・終えるを断る
`CanActivate`、`CanDeactivate`、`CanComplete`をオーバーライドしてエラーを返すと、対応する操作を断れます。返したエラーは、そのまま`Activate`などの戻り値になります。

これらは`<reads>`なので、調べるだけの関数です。値を変える処理は、成功したあとに呼ばれる`OnActivate`、`OnDeactivate`、`OnComplete`に書きます。作り方は[objective_error](../objective_error/README.md)にあります。

## 動きと注意点
`Activate`、`Deactivate`、`Complete`は失敗しても止まらず、`result`を返します。`if`の条件にそのまま書けないので、`Goal.Activate().GetSuccess[]`のように調べます。

`Complete`は、`CanComplete`で確かめる、`State`を`Complete`にする、`OnComplete`を呼ぶ、の順に進みます。`CanComplete`が断ると、`State`は変わらず、`OnComplete`も呼ばれません。`CompleteEvent`が届くのは、`Complete`を呼んだ処理が終わったあとです。直後の行では、まだ届いていません（v44.00）。

`Complete`に渡した理由は、`OnComplete`と`CompleteEvent`にそのまま届きます。成功と失敗の区別は[complete_objective_reason](../complete_objective_reason/README.md)で付けます。

## 宣言
```verse
# A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives.
# * Eliminate 10 enemies: one counter that completes at its target.
# * Hold the point for 60 seconds: time accumulated while a condition holds.
# * Clear the dungeon: nested objectives that complete in sequence or together.
objective<native><public> := class<abstract><castable><unique>:
    # This objective's lifecycle state.
    var<private> State<native><public>:objective_state = external {}

    # Returns a `message` describing progress, for example `"3 / 10"`.
    GetProgress<native><native_callable><public>()<reads>:message

    # Signals `ProgressEvent`.
    SignalProgressEvent<native><final><protected>()<transacts>:void

    # Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
    Activate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be activated; the default succeeds.
    # Veto by returning errors.
    CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective starts.
    OnActivate<native><native_callable><protected>()<transacts>:void

    # Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
    Deactivate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be deactivated; the default succeeds.
    # Veto by returning errors.
    CanDeactivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective stops.
    OnDeactivate<native><native_callable><protected>()<transacts>:void

    # Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
    Complete<native><final><public>(Reason:complete_objective_reason)<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be completed for `Reason`; the default succeeds.
    # Veto by returning errors.
    CanComplete<native><native_callable><public>(Reason:complete_objective_reason)<reads>:result(void, []objective_error)

    # Called after this objective is complete, possibly more than once.
    OnComplete<native><native_callable><protected>(Reason:complete_objective_reason)<transacts>:void

    # Signaled when this objective completes.
    CompleteEvent<native><final><public>:listenable(objective_complete_event_data) = external {}

    # Signaled when this objective's progress changes.
    ProgressEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is activated.
    ActivateEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is deactivated.
    DeactivateEvent<native><final><public>:listenable(objective) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `State` | `objective_state` | いまの状態。書き換えは`Activate`などの関数で行う。 |
| `ActivateEvent` | `listenable(objective)` | 始まったときに、この目標を届ける。 |
| `DeactivateEvent` | `listenable(objective)` | 止まったときに、この目標を届ける。 |
| `ProgressEvent` | `listenable(objective)` | 進み具合が変わったときに、この目標を届ける。 |
| `CompleteEvent` | `listenable(objective_complete_event_data)` | 終わったときに、目標と理由を届ける。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Activate` | 目標を始める。 |
| `Deactivate` | 目標を止める。 |
| `Complete` | 理由を付けて目標を終える。 |
| `GetProgress` | 進み具合を表す`message`を返す。オーバーライドして使う。 |
| `SignalProgressEvent` | `ProgressEvent`を出す。派生クラスの中から呼ぶ。 |
| `CanActivate`、`CanDeactivate`、`CanComplete` | してよいかを答える。エラーを返すと断れる。 |
| `OnActivate`、`OnDeactivate`、`OnComplete` | そうなったあとに呼ばれる。オーバーライドして使う。 |

## 関連
- [quest](../quest/README.md)
- [progress_objective](../../UnrealEngine/progress_objective/README.md)
- [objective_state](../objective_state/README.md)
- [objective_complete_event_data](../objective_complete_event_data/README.md)
- [有料アイテムとクエスト](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
