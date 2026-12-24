# player_marker_device

> 要約: プレイヤーに目印を付けて、ミニマップで追えるようにするデバイスです。体力や距離を一緒に出すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
賞金首、鬼ごっこの鬼、旗を持った人のように、動く人の居場所を見せたいときに使います。動かない場所の目印は、[beacon_device](../beacon_device/README.md)の表から選びます。

## 使い方
`Attach`で付けて`Detach`で外します。文字、アイコン、色、何を表示するかはエディタで決めます。地図に出すには、「マップに表示」（*Show On Map*）を「マップとミニマップ」に変えます。デフォルトの「なし」では、地図には出ません。

次の例は、敵を倒した人を新しい賞金首にします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bounty_marker_device := class(creative_device):

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    BountyMarker:player_marker_device = player_marker_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{EliminationManager.EliminationEvent.Subscribe(OnEliminated)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            BountyMarker.DetachFromAll()
            BountyMarker.Attach(Eliminator)
```

付ける前に`DetachFromAll`を呼んでいるので、目印はいつも1人だけです。前の賞金首を変数で覚えておく必要もありません。複数の人に付けたままにしたいなら、この1行を外して、外す人だけを`Detach`します。

### 持ち物の数の監視
目印を付けた人の持ち物を、種類を2つまで決めて監視できます。数が変わると`FirstItemValueChangedEvent`、エディタで決めた条件を満たすと`FirstItemValueReachedEvent`が届きます。`Second〜`は2つ目の種類の分です。賞金首が金塊を10個集めたら逃げ切り、といったルールを、持ち物を定期的に調べるコード無しで作れます。この例なら、「1つ目のアイテムの起動条件」（*First Item Trigger Condition*）を「以上」、「1つ目のアイテムの目標値」（*First Item Target Value*）を10にします。起動条件はデフォルトでは「比較しない」なので、変えないと`FirstItemValueReachedEvent`は届きません。

## 宣言
```verse
# Used to mark an `agent`'s position on the minimap and configure the information shown for marked `agent`s.
# 
# Example configuration options:
# * Health and shield bars for marked players.
# * Distance to a marked player.
# 
# Example marker appearance options:
# * Customized text label displayed on marked players.
# * Alternative minimap icon and icon color.
player_marker_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the first item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    FirstItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the second item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    SecondItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the first monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    FirstItemValueReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the second monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    SecondItemValueReachedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Attaches a marker to `Agent`.
    Attach<public>(Agent:agent):void = external {}

    # Detaches a marker from `Agent`.
    Detach<public>(Agent:agent):void = external {}

    # Detaches markers from all marked `agent`s.
    DetachFromAll<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FirstItemValueChangedEvent` | `listenable(agent)` | 監視している1つ目の種類の数が変わったときに届く。目印を付けた人を渡す。 |
| `SecondItemValueChangedEvent` | `listenable(agent)` | 2つ目の種類の数が変わったときに届く。目印を付けた人を渡す。 |
| `FirstItemValueReachedEvent` | `listenable(agent)` | 1つ目の種類の数が、決めた条件を満たしたときに届く。目印を付けた人を渡す。 |
| `SecondItemValueReachedEvent` | `listenable(agent)` | 2つ目の種類の数が、決めた条件を満たしたときに届く。目印を付けた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Attach` | 1人に目印を付ける。 |
| `Detach` | 1人の目印を外す。 |
| `DetachFromAll` | 付いている人全員の目印を外す。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [旗を持つ人に付ける例（capture_item_spawner_device）](../capture_item_spawner_device/README.md)
- [鬼ごっこ（learn.gorosuke.net）](https://learn.gorosuke.net/mini-game/party/tag/)
