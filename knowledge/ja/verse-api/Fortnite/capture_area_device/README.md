# capture_area_device

> 要約: チームで取り合う陣地や、物を届ける納品所を作るデバイスです。誰が入ったか、どのチームが取ったかを知らせます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
陣取り、持っている間だけ点が入る丘、アイテムの納品に使います。入ったことが分かれば十分なら[volume_device](../volume_device/README.md)、人数で判定したいなら[player_counter_device](../player_counter_device/README.md)のほうが設定は少なく済みます。取り合いの進み方を自分で決めたいときは、Verseで書く[陣取りのサンプル](../../../uefn/06_Samples/CaptureZone.md)があります。

## 使い方
次の例は、陣地を取ったチームのうち、中に立っている人に点を入れ続けます。

置いたままでは、どのチームも陣地を取れません。エディタの「チームにより奪取可能」（*Can be Captured By Team*）を「全て」にしておきます。点はコードで入れるので、デバイス側の「定期スコア」（*Periodic Scoring*）はオフのままにします。両方で入れると二重になります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

hill_score_device := class(creative_device):

    @editable
    Hill:capture_area_device = capture_area_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    ScoreInterval:float = 2.0

    # 陣地を持っているチーム。中立なら空
    var MaybeOwner:?team = false
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Hill.ControlChangeEvent.Subscribe(OnCaptured)
            Hill.NeutralizeEvent.Subscribe(OnNeutralized)
        loop:
            Sleep(ScoreInterval)
            GiveScore()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCaptured(Agent:agent):void =
        if (Team := GetPlayspace().GetTeamCollection().GetTeam[Agent]):
            set MaybeOwner = option{Team}

    OnNeutralized(MaybeAgent:?agent):void =
        set MaybeOwner = false

    GiveScore():void =
        Teams := GetPlayspace().GetTeamCollection()
        if (OwnerTeam := MaybeOwner?):
            for (Agent : Hill.GetAgentsInVolume(), Teams.IsOnTeam[Agent, OwnerTeam]):
                ScoreManager.Activate(Agent)
```

`ControlChangeEvent`が渡すのはチームではなく、取った人です。その人のチームに直して覚えておくと、取った本人が島を抜けても点は入り続けます。配るときは、中にいる人のうちそのチームの人だけを`for`の条件で選んでいます。中立に戻ったら`NeutralizeEvent`で忘れます。

### イベントの選び方
| 知りたいこと | イベント |
| --- | --- |
| 誰かが入った・出た | `AgentEntersEvent`、`AgentExitsEvent` |
| 無人から1人目が入った、最後の1人が出た | `FirstAgentEntersEvent`、`LastAgentExitsEvent` |
| 取り始めた、取り終わった | `ControlChangeStartsEvent`、`ControlChangeEvent` |
| 相手が入って取り合いになった | `AreaIsContestedEvent` |
| アイテムが届いた・消費された | `ItemIsDeliveredEvent`、`ItemIsConsumedEvent` |

取っている途中の進み具合は`CaptureProgress`で読めます。`0.0`から始まり`1.0`で取り終わりなので、進みを示すバーにそのまま使えます。ただし、置いたままでは「制圧時間」（*Control Time*）が「即時」で、入るとすぐに取り終わります。途中を見せたいなら秒数を入れておきます。中立に戻る設定や、時間で減る設定があると、`0.0`へ向かって下がります。

### コードから持ち主を変える
`GiveControl(Agent)`はその人のチームに陣地を渡し、`Neutralize`は誰の物でもない状態に戻します。`Reset`も占領を解きますが、`NeutralizeEvent`は届きませんでした（v44.00）。イベントで明かりや点を切り替えているなら`Neutralize`を使います。

取らせない時間を作る関数は2つあり、`GiveControl`への効き方が違います（v44.00）。

- `Disable`: デバイスごと止まり、`GiveControl`も効きません。digestの説明では、`CaptureProgress`も`0.0`になります。
- `DisallowCapture`: プレイヤーには取らせませんが、コードからの`GiveControl`は効きます。演出で持ち主を決めたいときはこちらです。

## 動きと注意点
- `SetRadius`と`SetHeight`に渡す値は、v44.00では5.0までで、それより大きい値は5.0になりました。単位はdigestの説明ではメートルですが、エディタの「キャプチャー範囲」（*Capture Radius*）はタイルです。置いたままの0.25でも、中心から横に1.5m離れた人が中に入っていました（v44.00）。数字だけで決めず、実際に立って広さを確かめてください。
- `GetAgentsInVolume`と`IsInArea`はその時点で中にいる人を調べます。テレポートで中へ移した人も数に入りました（v44.00）。ただし、中心の床の高さちょうどへの`TeleportTo`は失敗したので、行き先は150cmほど上にします。
- `NeutralizeEvent`だけは`?agent`を渡します。中立にした人がいない場合もあるので、中身を確かめてから使います。

## 宣言
```verse
# Used to create a zone that can trigger effects once players enter it. Can be set up to be capturable by a team, to provide a score while held, or to require a specific item as a drop-off.
capture_area_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the first `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    FirstAgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when the last `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    LastAgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when this device is contested.
    # Sends the `agent` that is contesting this device.
    AreaIsContestedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is scored.
    # Sends the `agent` that scored this device.
    AreaIsScoredEvent<public>:listenable(agent) = external {}

    # Signaled when this device control change starts.
    # Sends the `agent` that is triggering this device control change.
    ControlChangeStartsEvent<public>:listenable(agent) = external {}

    # Signaled when this device control changes.
    # Sends the `agent` that triggered this device control change.
    ControlChangeEvent<public>:listenable(agent) = external {}

    # Signaled when this device enters the neutralized state.
    # Sends the `agent` that was responsible for neutralizing the area (the player in the area at the time of neutralization, prioritized by the one who has been in the area the longest), if one exists.
    NeutralizeEvent<public>:listenable(?agent) = external {}

    # Signaled when an item is consumed by this device.
    # Sends the `agent` that provided the item to this device.
    ItemIsConsumedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is delivered to this device.
    # Sends the `agent` that delivered the item to this device.
    ItemIsDeliveredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Allows this device to be captured.
    AllowCapture<public>():void = external {}

    # Disallows this device from being captured.
    DisallowCapture<public>():void = external {}

    # Toggles between `AllowCapture` and `DisallowCapture`.
    ToggleCaptureAllowed<public>():void = external {}

    # Resets control of this device for all teams.
    (/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}

    # Gives control of this device to the capturing `agent`'s team.
    GiveControl<public>(Agent:agent):void = external {}

    # Clears control of this device for all teams.
    Neutralize<public>():void = external {}

    # The current capture progress of the capture area.
    # As a team captures the area, the value will increase from 0.0 to 1.0, with 1.0 representing a fully captured area.
    # If the device supports neutralization or decay, the value will drop back towards 0.0 as it returns to neutral.
    # If the device is disabled, the capture progress is set to 0.0.
    var<private> CaptureProgress<public>:float = external {}

    # Activates the objective pulse for this device.
    ActivateObjectivePulse<public>():void = external {}

    # Deactivates the objective pulse for this device.
    DeactivateObjectivePulse<public>():void = external {}

    # Sets the *Capture Height* (in meters) of the capture area.
    SetHeight<public>(Height:float):void = external {}

    # Returns the *Capture Height* (in meters) of the capture area.
    GetHeight<public>()<reads>:float = external {}

    # Sets the *Capture Radius* (in meters) of the capture area.
    SetRadius<public>(Radius:float):void = external {}

    # Returns the *Capture Radius* (in meters) of the capture area.
    GetRadius<public>()<reads>:float = external {}

    # Returns an array of agents that are currently occupying the Capture Area.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Is true when `Agent` is in the Capture Area.
    IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | 誰かが入ったときに届く。入った人を渡す。 |
| `AgentExitsEvent` | `listenable(agent)` | 誰かが出たときに届く。出た人を渡す。 |
| `FirstAgentEntersEvent` | `listenable(agent)` | 最初の1人が入ったときに届く。その人を渡す。 |
| `LastAgentExitsEvent` | `listenable(agent)` | 最後の1人が出たときに届く。その人を渡す。 |
| `AreaIsContestedEvent` | `listenable(agent)` | 取り合いになったときに届く。争っている人を渡す。 |
| `AreaIsScoredEvent` | `listenable(agent)` | 点が入ったときに届く。点を入れた人を渡す。 |
| `ControlChangeStartsEvent` | `listenable(agent)` | 持ち主が変わり始めたときに届く。きっかけの人を渡す。 |
| `ControlChangeEvent` | `listenable(agent)` | 持ち主が変わったときに届く。取った人を渡す。 |
| `NeutralizeEvent` | `listenable(?agent)` | 中立になったときに届く。中にいる人のうち、いちばん長くいた人を渡す（いなければ空）。 |
| `ItemIsConsumedEvent` | `listenable(agent)` | アイテムが消費されたときに届く。出した人を渡す。 |
| `ItemIsDeliveredEvent` | `listenable(agent)` | アイテムが届けられたときに届く。届けた人を渡す。 |
| `CaptureProgress` | `float` | 取っている進み具合（0.0〜1.0）。読み取り専用。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |
| `ToggleEnabled` | 有効と無効を入れ替える。 |
| `AllowCapture` | プレイヤーが取れるようにする。 |
| `DisallowCapture` | プレイヤーが取れないようにする。 |
| `ToggleCaptureAllowed` | 取れる・取れないを入れ替える。 |
| `GiveControl` | その人のチームの物にする。 |
| `Neutralize` | 誰の物でもない状態に戻し、`NeutralizeEvent`を出す。 |
| `Reset` | 全チームの占領を解く。 |
| `GetAgentsInVolume` | 中にいる人の配列を返す。 |
| `IsInArea` | その人が中にいれば成功する。 |
| `SetRadius` | 半径をメートルで設定する。 |
| `GetRadius` | 半径をメートルで返す。 |
| `SetHeight` | 高さをメートルで設定する。 |
| `GetHeight` | 高さをメートルで返す。 |
| `ActivateObjectivePulse` | この場所を示すパルスを出す。 |
| `DeactivateObjectivePulse` | パルスを止める。 |

## 関連
- [範囲に居続けたチームが陣地を取る](../../../uefn/06_Samples/CaptureZone.md)
- [旗を出すcapture_item_spawner_device](../capture_item_spawner_device/README.md)
