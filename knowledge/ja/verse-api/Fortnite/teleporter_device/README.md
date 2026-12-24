# teleporter_device

> 要約: プレイヤーや小道具を、離れた場所へ瞬時に移すデバイスです。入ると移る扉としても、コードから呼ぶ移動先としても使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
移動先を座標ではなく、レベルに置いた物で決めたいときに使います。場所を変えたくなっても、テレポーターを動かすだけで済みます。

移せたかどうかで処理を分けたい場合は、`fort_character.TeleportTo[]`の方が合います。テレポーターの関数は成功も失敗も返しません（[テレポートの選び方](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)）。

## 使い方
移す関数は2つあり、「どこへ移るか」が逆です。

| 関数 | 移る先 | 向いている使い方 |
| --- | --- | --- |
| `Teleport(Agent)` | このデバイスのある場所 | 行き先が1つに決まっている移動 |
| `Activate(Agent)` | このデバイスに設定した行き先のグループ | 入口に入ったのと同じ動きをさせる。グループに複数あれば、その中から選ばれる |

次の例は、開始ボタンが押されたら、参加者を順番に別々の出口へ移します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

arena_start_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Exits:[]teleporter_device = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{StartButton.InteractedWithEvent.Subscribe(OnStart)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStart(Presser:agent):void =
        for:
            Index -> Player : GetPlayspace().GetPlayers()
            Exit := Exits[Mod[Index, Exits.Length]]
            Exit.IsEnabled[]
        do:
            Exit.Teleport(Player)
```

`Mod[Index, Exits.Length]`は、番号を出口の数で割った余りです。参加者の方が多くても、最初の出口に戻って割り当てられます。出口が少ないと何人も同じ場所へ送ることになるので、参加人数に近い数を置いておきましょう。

`IsEnabled[]`を条件に入れたのは、無効のテレポーターへ`Teleport`を呼んでも、黙って何も起きないからです。この書き方だと、無効の出口に当たった人は移りません。必ず全員を移したい場合は、先に有効な出口だけの配列を作ります。

## 動きと注意点
- 無効の間に`Teleport(Agent)`を呼んでも、プレイヤーはその場から動きませんでした。`Enable`した後は、テレポーターの位置へ移りました（v44.00）。`Enable`と`Disable`の結果は、同じ処理の中ですぐ`IsEnabled[]`に反映されます。
- 行き先をつないでいないテレポーターで`Activate`を呼んでも、動きませんでした（v44.00）。呼び寄せたいだけなら`Teleport`を使います。
- 行き来できる扉にするには、`ActivateLinkToTarget`を入口と出口の両方で呼びます。digestでも、両方で有効にする必要があるとされています。
- 小道具も移せます（v43.00以降にアップロードしたプロジェクト）。`Teleport(Prop)`と`Activate(Prop)`を使い、出入りは`EnterPropEvent`と`TeleportPropEvent`で受けます。物理で転がる小道具なら、詳細パネルの「物理演算小道具を許可」（*Allow Physics Props*）をオンにしておきます。

## 宣言
```verse
# Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
teleporter_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Signaled when an `agent` enters this device.
    # Sends the `agent` that entered this device.
    EnterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` emerges from this device.
    # Sends the `agent` that emerged from this device.
    TeleportedEvent<public>:listenable(agent) = external {}

    # Teleport `Agent` to the target group using this device.
    Activate<public>(Agent:agent):void = external {}

    # When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin teleporter. Both origin and destination teleporters need to have this activated to work as expected.
    ActivateLinkToTarget<public>():void = external {}

    # Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
    DeactivateLinkToTarget<public>():void = external {}

    # Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporter Group*, this may be another randomly chosen `teleporter_device` from that group.
    ResetLinkToTarget<public>():void = external {}

    # Teleport `Agent` to this device.
    Teleport<public>(Agent:agent):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a 'creative_prop' enters this device.
    # Sends the 'creative_prop' that entered this device.
    EnterPropEvent<public>:listenable(creative_prop) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a `creative_prop` emerges from this device.
    # Sends the `creative_prop` that emerged from this device.
    TeleportPropEvent<public>:listenable(creative_prop) = external {}

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    IsEnabled<override>()<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to the target group using this device.
    Activate<public>(Prop:creative_prop):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to this device.
    Teleport<public>(Prop:creative_prop):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EnterEvent` | `listenable(agent)` | `agent`がこのテレポーターに入ったときに届く。 |
| `TeleportedEvent` | `listenable(agent)` | `agent`がこのテレポーターから出てきたときに届く。 |
| `EnterPropEvent` | `listenable(creative_prop)` | 小道具がこのテレポーターに入ったときに届く。 |
| `TeleportPropEvent` | `listenable(creative_prop)` | 小道具がこのテレポーターから出てきたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Activate` | 設定した行き先のグループへ移す。小道具も渡せる。 |
| `ActivateLinkToTarget` | 行き先から戻ってこられるようにつなぐ。両方のテレポーターで呼ぶ。 |
| `DeactivateLinkToTarget` | つながりを切り、行き先から戻れないようにする。 |
| `ResetLinkToTarget` | 今の行き先を取り消して、選び直す。グループなら別のテレポーターになることがある。 |
| `Teleport` | このテレポーターの場所へ移す。小道具も渡せる。 |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |

## 関連
- [行き来できるワープゲート](../../../uefn/06_Samples/TeleportGate.md)
- [TeleportとActivateの違い（learn.gorosuke.net）](https://learn.gorosuke.net/device/move/teleporter/)
