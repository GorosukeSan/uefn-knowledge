# mutator_zone_device

> 要約: 範囲の中だけ、重力や建築・武器の可否などのルールを変えるデバイスです。中でエモートした人も分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「この広場では武器を使えない」「この部屋だけ重力が弱い」のように、場所でルールを変えたいときに使います。変えるルールは詳細パネルで選び、Verseでは有効・無効の切り替えと、出入りの検知を受け持ちます。

ルールを変えずに出入りだけ知りたいなら、[volume_device](../volume_device/README.md)で足ります。エモートの開始と終了を受け取れるのは、こちらのデバイスです。

## 使い方
次の例は、ステージの上で3秒踊り続けた人に報酬を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dance_stage_device := class(creative_device):

    @editable
    Stage:mutator_zone_device = mutator_zone_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    HoldSeconds:float = 3.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Stage.AgentBeginsEmotingEvent.Subscribe(OnEmoteStarted)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEmoteStarted(Agent:agent):void =
        spawn{RewardDance(Agent)}

    RewardDance(Agent:agent)<suspends>:void =
        KeptDancing := race:
            block:
                Sleep(HoldSeconds)
                true
            block:
                AwaitEmoteEnd(Agent)
                false
        if (KeptDancing?, Stage.IsInVolume[Agent]):
            Granter.GrantItem(Agent)

    # ほかの人の分は読み飛ばす
    AwaitEmoteEnd(Agent:agent)<suspends>:void =
        loop:
            Stopped := Stage.AgentEndsEmotingEvent.Await()
            if (Stopped = Agent):
                break
```

`race`で「3秒たつ」と「踊りをやめる」を競わせて、先に終わった方の値を受け取っています。`AgentEndsEmotingEvent`は全員分が届くので、待っている本人かどうかを比べてから抜けます。踊り終わりの知らせが来る前にゾーンから出た場合に備えて、渡す前に`IsInVolume[]`でも確かめています。

ルールを時間で切り替える場合は、親の[effect_volume_device](../effect_volume_device/README.md)にある`Enable`と`Disable`を呼びます。

## 動きと注意点
- エモートのイベントは、*Affects Players*がオフのときや、相手が*Safe Team*にいるときは届きません。反応しないときは、この2つの設定を見てください。
- `TeleportTo`で中へ移した人も、0.5秒後には`IsInVolume[]`と`GetAgentsInVolume()`で中にいると判定されました（v44.00）。
- `UpdateSelectedTeam(Agent)`と`UpdateSelectedClass(Agent)`は、詳細パネルの*Selected Team*・*Selected Class*を、渡した人のチームやクラスに書き換えます。拠点を取ったチームだけに効くゾーンのように、対象を途中で変えたいときに使います。

## 宣言
```verse
# Used to specify a zone where custom gameplay effects can be applied (e.g. gravity, no build, no weapons).
mutator_zone_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` in this zone begins emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled.
    # Sends the `agent` that started emoting.
    AgentBeginsEmotingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in this zone ends emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled.
    # Sends the `agent` that stopped emoting.
    AgentEndsEmotingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` enters this zone.
    # Sends the `agent` entering this zone.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this zone.
    # Sends the `agent` exiting this zone.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Updates *Selected Class* to `Agent`'s class.
    UpdateSelectedClass<public>(Agent:agent):void = external {}

    # Updates *Selected Team* to `Agent`'s team.
    UpdateSelectedTeam<public>(Agent:agent):void = external {}

    # Is true when `Agent` is in the zone.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentBeginsEmotingEvent` | `listenable(agent)` | 中にいる人がエモートを始めたときに届く。 |
| `AgentEndsEmotingEvent` | `listenable(agent)` | 中にいる人がエモートをやめたときに届く。 |
| `AgentEntersEvent` | `listenable(agent)` | `agent`がゾーンに入ったときに届く。 |
| `AgentExitsEvent` | `listenable(agent)` | `agent`がゾーンから出たときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `UpdateSelectedClass` | *Selected Class*を`Agent`のクラスに変える。 |
| `UpdateSelectedTeam` | *Selected Team*を`Agent`のチームに変える。 |
| `IsInVolume` | `Agent`が中にいれば成功する。 |
| `GetAgentsInVolume` | 今、中にいる`agent`を配列で返す。 |

## 関連
- [範囲検知（Volume / ゾーン）の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
