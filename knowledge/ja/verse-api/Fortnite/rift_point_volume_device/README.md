# rift_point_volume_device

> 要約: 爆弾を設置する側と解除する側に分かれて戦う、設置場所のデバイスです。設置・解除・起爆をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
攻める側が爆弾を設置し、守る側が解除する、爆破ルールの試合に使います。設置するのは「裂け目ポイント」（Rift Point）というアイテムで、このデバイスが配るわけではありません。攻める側には[item_granter_device](../item_granter_device/README.md)などで渡しておきます。

エリアに居続けて取る形のルールなら[capture_area_device](../capture_area_device/README.md)です。

## 使い方
次の例は、設置された後、解除と起爆のどちらになるかで勝者を決めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bomb_match_device := class(creative_device):

    @editable
    Site:rift_point_volume_device = rift_point_volume_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    OnBegin<override>()<suspends>:void =
        Site.PlantEvent.Await()
        race:
            block:
                Defuser := Site.DefuseEvent.Await()
                EndGame.Activate(Defuser)
            block:
                Planter := Site.DetonateEvent.Await()
                EndGame.Activate(Planter)
```

設置されたら、結果は解除か起爆のどちらかです。`race`で2つを並べると、先に起きた方の処理だけが最後まで進みます。解除した人と設置した人がそれぞれのイベントで届くので、そのまま[end_game_device](../end_game_device/README.md)に渡しています。渡した人のチームを勝ちにするには、`end_game_device`の「勝っているチーム」（*Winning Team*）を「起動するチーム」（*Activating Team*）に変えておきます。

置くときに、設置できるチームと解除できるチームを決めます（「設置チーム」（*Planting Team*）、「解除チーム」（*Defusing Team*））。設置チームが「任意」（*Any*）だと、守る側も設置できてしまいます。時間のデフォルトは、設置4秒・解除7秒・起爆まで45秒です。

## 動きと注意点
- 設置や解除を始めただけのときは、`PlantStartEvent`や`DefuseStartEvent`が届きます。やめると`PlantCancelEvent`と`DefuseCancelEvent`です。「解除中」の表示を出すなら、始まり・中止・完了の3つを受けないと、表示が残ります。
- `Disable`にすると設置できなくなります。設置場所をラウンドごとに変えるなら、使う方だけを`Enable`にします。
- `OnAgentEntered`と`OnAgentExited`で、設置場所に人が入ったことも分かります。別に[volume_device](../volume_device/README.md)を重ねる必要はありません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PlantStartEvent` | `listenable(agent)` | 設置を始めた人を渡す。 |
| `PlantCancelEvent` | `listenable(agent)` | 設置を途中でやめた人を渡す。 |
| `PlantEvent` | `listenable(agent)` | 設置した人を渡す。 |
| `DefuseStartEvent` | `listenable(agent)` | 解除を始めた人を渡す。 |
| `DefuseCancelEvent` | `listenable(agent)` | 解除を途中でやめた人を渡す。 |
| `DefuseEvent` | `listenable(agent)` | 解除した人を渡す。 |
| `DetonateEvent` | `listenable(agent)` | 起爆したときに、設置した人を渡す。 |
| `OnAgentEntered` | `listenable(agent)` | 設置場所に入った人を渡す。 |
| `OnAgentExited` | `listenable(agent)` | 設置場所から出た人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsInVolume` | 渡した人が設置場所の中にいれば成功する。 |
| `GetAgentsInVolume` | 設置場所の中にいる人の一覧を返す。 |
| `Enable` | 設置できるようにする。 |
| `Disable` | 設置できないようにする。 |
| `IsEnabled` | 有効なら成功する。 |
