# rift_point_volume_device

> 要約: リフトポイントアイテムを管理するボリュームデバイスで、プレイヤーがアイテムを設置できる領域を作り、サーチ＆デストロイ型のゲームプレイを実現する。設置・解除・起爆などのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The Rift Point volume is used to interface with and manage the Rift Point item,
# and provides an area that enables players to plant the item to create search and destroy style gameplay.
rift_point_volume_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Sends an event when planting the Rift Point is started, passing in the planting `agent`.
    PlantStartEvent<public>:listenable(agent) = external {}

    # Sends an event when planting the Rift Point is canceled, passing in the planting `agent`.
    PlantCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is planted, passing in the planting `agent`.
    PlantEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is started, passing in the defusing `agent`.
    DefuseStartEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is canceled, passing in the defusing `agent`.
    DefuseCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is defused, passing in the defusing `agent`.
    DefuseEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point detonates, passing in the planting `agent`.
    DetonateEvent<public>:listenable(agent) = external {}

    # Sends an event when an `agent` enters the volume.
    OnAgentEntered<public>:listenable(agent) = external {}

    # Sends an event when an `agent` exits the volume.
    OnAgentExited<public>:listenable(agent) = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Enables the device, allowing the Rift Point to be planted.
    Enable<override>():void = external {}

    # Disables the device, preventing the Rift Point from being planted.
    Disable<override>():void = external {}

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PlantStartEvent` | `PlantStartEvent<public>:listenable(agent) = external {}` | Rift Point の設置が始まったときにイベントを送り、設置する `agent` を渡す。 |
| `PlantCancelEvent` | `PlantCancelEvent<public>:listenable(agent) = external {}` | Rift Point の設置が中止されたときにイベントを送り、設置していた `agent` を渡す。 |
| `PlantEvent` | `PlantEvent<public>:listenable(agent) = external {}` | Rift Point が設置されたときにイベントを送り、設置した `agent` を渡す。 |
| `DefuseStartEvent` | `DefuseStartEvent<public>:listenable(agent) = external {}` | Rift Point の解除が始まったときにイベントを送り、解除する `agent` を渡す。 |
| `DefuseCancelEvent` | `DefuseCancelEvent<public>:listenable(agent) = external {}` | Rift Point の解除が中止されたときにイベントを送り、解除していた `agent` を渡す。 |
| `DefuseEvent` | `DefuseEvent<public>:listenable(agent) = external {}` | Rift Point が解除されたときにイベントを送り、解除した `agent` を渡す。 |
| `DetonateEvent` | `DetonateEvent<public>:listenable(agent) = external {}` | Rift Point が起爆したときにイベントを送り、設置した `agent` を渡す。 |
| `OnAgentEntered` | `OnAgentEntered<public>:listenable(agent) = external {}` | `agent` がボリュームに入ったときにイベントを送る。 |
| `OnAgentExited` | `OnAgentExited<public>:listenable(agent) = external {}` | `agent` がボリュームから出たときにイベントを送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `IsInVolume` | `Agent` がボリューム内にいれば成功する。失敗することがある（`<decides>`）。 |
| `GetAgentsInVolume` | 現在ボリューム内にいるエージェントの配列を返す。 |
| `Enable` | デバイスを有効にして、リフトポイントを設置できるようにする。 |
| `Disable` | デバイスを無効にして、リフトポイントを設置できないようにする。 |
| `IsEnabled` | コンポーネントが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
