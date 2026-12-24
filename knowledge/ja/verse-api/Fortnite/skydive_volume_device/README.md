# skydive_volume_device

> 要約: 入った人をスカイダイブの状態にして、風で押し上げたり運んだりする範囲を作るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
上の階へ運ぶ風のエレベーターや、空中を通り抜けるチューブに使います。風の向きはデバイスの向きと同じなので、傾けて並べると曲がった道も作れます。一度だけ跳ね上げるなら[crash_pad_device](../crash_pad_device/README.md)で足ります。

## 使い方
開始前の待機場所を作ってみます。範囲に入った人を空中に浮かべたまま閉じ込めておき、人数がそろったら一斉に放します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sky_lobby_device := class(creative_device):

    @editable
    SkyLobby:skydive_volume_device = skydive_volume_device{}

    @editable
    RequiredPlayers:int = 4

    # 人数がそろわなくても始める秒数
    @editable
    MaxWaitSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        SkyLobby.EnableVolumeLocking()
        race:
            WaitForPlayers()
            Sleep(MaxWaitSeconds)
        SkyLobby.DisableVolumeLocking()
        SkyLobby.Disable()

    WaitForPlayers()<suspends>:void =
        loop:
            if (SkyLobby.GetAgentsInVolume().Length >= RequiredPlayers):
                break
            SkyLobby.AgentEntersEvent.Await()
```

デフォルトの範囲は幅・奥行き・高さとも1タイルで、「押す力」（*Push Force*）は0.0です。待機場所に使うなら、詳細パネルで広さを変え、体を浮かせておける強さに調整します。

`EnableVolumeLocking`は、入った人が外へ出られないようにします。止めずに閉じ込めたままにすると進めなくなるので、`DisableVolumeLocking`を必ず呼びます。風そのものは、親の[effect_volume_device](../effect_volume_device/README.md)にある`Enable`と`Disable`で切り替えます。

### 誰がいるかを調べる
人が入る・出るたびに`AgentEntersEvent`と`AgentExitsEvent`が届きます。`ZoneOccupiedEvent`は空の範囲に最初の1人が入ったとき、`ZoneEmptiedEvent`は最後の1人が出たときだけです。「誰かがいる間だけ扇風機を回す」なら、この2つを使うと人数を数えずに済みます。

今いる人は`GetAgentsInVolume`で配列、特定の人がいるかは`IsInVolume[Agent]`で分かります。v44.00では、テレポートで出入りさせたときも、イベントと一覧の両方に反映されました。

## 宣言
```verse
# Used to create a zone where players are put into a skydive state. Can customize the amount of force used to push the player, and how fast players are launched into the air. The direction of the push is in relation to the device, so you can rotate and overlap several devices, then use variable speeds to create pneumatic tubes that propel players in different directions. You can even create unique traversal (traveling) options, where players can use these zones to reach places on your island they couldn't reach any other way.
skydive_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` enters the volume.
    # Sends the `agent` that entered the volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the volume.
    # Sends the `agent` that exited the volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from empty to occupied.
    # Sends the `agent` that entered the volume.
    ZoneOccupiedEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from occupied to empty.
    # Sends the `agent` that last left the volume.
    ZoneEmptiedEvent<public>:listenable(agent) = external {}

    # Enables volume locking which prevents users from leaving the volume once they've entered.
    EnableVolumeLocking<public>():void = external {}

    # Disables volume locking which prevents users from leaving the volume once they've entered.
    DisableVolumeLocking<public>():void = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | 人が範囲に入ったときに届く。 |
| `AgentExitsEvent` | `listenable(agent)` | 人が範囲から出たときに届く。 |
| `ZoneOccupiedEvent` | `listenable(agent)` | 空だった範囲に、最初の1人が入ったときに届く。 |
| `ZoneEmptiedEvent` | `listenable(agent)` | 最後の1人が出て、空になったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EnableVolumeLocking` | 入った人が出られないようにする。 |
| `DisableVolumeLocking` | また出られるようにする。 |
| `IsInVolume` | 渡した人が範囲にいれば成功する。 |
| `GetAgentsInVolume` | いま範囲にいる人を返す。 |
