# volume_device

> 要約: 範囲への出入りを知らせ、今だれが中にいるかも答えてくれるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「全員がゴールに入ったら終わり」「この部屋にいる人だけ移す」のように、範囲と人を結び付けたいときに使います。プレイヤーに効果は与えません。範囲の中の人を傷つけたいなら[damage_volume_device](../damage_volume_device/README.md)、建築や武器を制限したいなら[mutator_zone_device](../mutator_zone_device/README.md)です。

[trigger_device](../trigger_device/README.md)との違いは、「出た」と「中にいる」が分かることです。

## 使い方
調べ方は2通りあり、何を知りたいかで選びます。

- 出入りした瞬間に動かしたいなら、`AgentEntersEvent`と`AgentExitsEvent`をサブスクライブします。
- 今の状態を知りたいなら、`GetAgentsInVolume()`か`IsInVolume[Agent]`で、その場で問い合わせます。

次の例は、ボタンが押された瞬間に部屋の中にいるプレイヤーを、まとめて別の場所へ移します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

room_transfer_device := class(creative_device):

    @editable
    Room:volume_device = volume_device{}

    @editable
    DepartButton:button_device = button_device{}

    @editable
    Destination:teleporter_device = teleporter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{DepartButton.InteractedWithEvent.Subscribe(OnDepart)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDepart(Presser:agent):void =
        # NPC は飛ばして、プレイヤーだけを移す
        for (Agent : Room.GetAgentsInVolume(), Player := player[Agent]):
            Destination.Teleport(Player)
```

入った人・出た人を自分で数えて「中にいる人」の一覧を作る方法は、オススメしません。退出や復帰、テレポートのときに出たイベントが来ないケースがあり、いない人が一覧に残ってしまいます（[エリア所属の管理](../../../uefn/04_Gameplay_Platform/PlayerStateAndZoneMembership.md)）。必要になった瞬間に`GetAgentsInVolume()`を呼べば、自分で一覧を合わせ続けなくて済みます。

### プレイヤーだけを数える
`GetAgentsInVolume()`が返すのは`agent`の配列なので、NPCも含まれます。人数で扉を開けるような条件では、例のように`player[Agent]`で絞ってから数えましょう。

### 特定の人が中にいるかを調べる
`IsInVolume[Agent]`は、中にいなければ失敗します。全員がそろったかを調べるなら、`<decides>`の関数の中で`for (Player : Players): Area.IsInVolume[Player]`と書くと、1人でも外にいれば関数ごと失敗します。`Players`が空だと成功してしまうので、先に人数も確かめます。

## 動きと注意点
- 小道具の出入りは、`PropEnterEvent`と`PropExitEvent`で別に届きます。ボールがゴールに入ったかを調べるときに使えます。
- 範囲の大きさは詳細パネルで決めます。イベントが来ないときは、範囲が床や扉の前まで届いているかを確かめてください。
- `GetAgentsInVolume()`は`<reads>`、`IsInVolume[]`は`<transacts>`なので、どちらも`if`や`for`の条件に書けます。

## 宣言
```verse
# Used to track when agents enter and exit a volume.
volume_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the device volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the device volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when an `creative_prop` entered the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when an `creative_prop` exited the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | `agent`が範囲に入ったときに届く。 |
| `AgentExitsEvent` | `listenable(agent)` | `agent`が範囲から出たときに届く。 |
| `PropEnterEvent` | `listenable(creative_prop)` | 小道具が範囲に入ったときに届く。 |
| `PropExitEvent` | `listenable(creative_prop)` | 小道具が範囲から出たときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetAgentsInVolume` | 今、範囲の中にいる`agent`を配列で返す。 |
| `IsInVolume` | `Agent`が範囲の中にいれば成功する。 |

## 関連
- [範囲検知（Volume / ゾーン）の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
