# water_device

> 要約: 泳ぐ・釣りをする・ボートを走らせるための水場を作るデバイスです。水位を上げたり下げたりすることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
だんだん水が上がってくる部屋や、水を抜くと道が現れる仕掛けに使います。水に入った・出たことも分かるので、「水に落ちたら失敗」の判定にもなります。

## 使い方
レバーを引くと水が上がり、満ちてから10秒で引いていく部屋です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

flood_room_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # 始めの水位を 0 にして、空の部屋から始める
    @editable
    Water:water_device = water_device{}

    @editable
    HoldSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Lever.InteractedWithEvent.Await()
            Water.BeginVerticalFilling()
            Water.VerticalFillingCompletedEvent.Await()
            Sleep(HoldSeconds)
            Water.BeginVerticalEmptying()
            Water.VerticalEmptyingCompletedEvent.Await()
```

空の部屋から始めるので、詳細パネルの「垂直方向の水の初期パーセンテージ」（*Default Vertical Water Percentage*）を0にしておきます。デフォルトは100で、始めから満ちた状態です。

この設定が決めるのは始めの水位だけです。`BeginVerticalFilling`は、設定が何％でも水場のいちばん上まで満たし、満ちると`VerticalFillingCompletedEvent`が届きます。途中の高さで止めたいときは`StopVerticalMovement`を使います。

止めた水位から続きを動かすのは`ResumeVerticalMovement`です。`Reset`を呼ぶと、詳細パネルで決めた始めの水位に戻ります。

### 水に入った人を調べる
出入りは`AgentEntersWaterEvent`と`AgentExitsWaterEvent`で届きます。水の中にいる人の一覧を返す関数はないので（v44.10）、必要なら自分の変数で数えます。

## 動きと注意点
- 無効の間に`BeginVerticalFilling`を呼んでも、満ちたイベントは届きませんでした（v44.00）。先に`Enable`しておかないと、`Await`で止まったままになります。
- もう満ちているときに`BeginVerticalFilling`を呼んでも、`VerticalFillingCompletedEvent`は届きません。`Reset`で水位が戻ったときも、完了のイベントは届きません（いずれもv44.10）。どちらも`Await`で待つと止まったままになります。
- 水が動く時間は、水場の高さと、詳細パネルの注入・放出の速さで決まります。デフォルトの速さは毎分60タイルで、高さ4タイルの水場は空から約4秒で満ちました（v44.10）。大きさを変えても動くように、秒数ではなく完了のイベントを待ちます。

## 宣言
```verse
# Used to create and manipulate volumes of water where players can swim, fish, or drive boats.
water_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the water.
    # Sends `agent` that entered the water.
    AgentEntersWaterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the water.
    # Sends `agent` that exited the water.
    AgentExitsWaterEvent<public>:listenable(agent) = external {}

    # Signals when the volume is filled to the water level set in the *Default Vertical Water Percentage* option.
    VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}

    # Signals when the water volume is completely empty.
    VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option.
    (/Fortnite.com/Devices/water_device:)Reset<public>():void = external {}

    # Starts vertically emptying the water in the volume.
    BeginVerticalEmptying<public>():void = external {}

    # Starts vertically filling the water in the volume.
    BeginVerticalFilling<public>():void = external {}

    # Stops filling or emptying the volume.
    StopVerticalMovement<public>():void = external {}

    # Resumes either filling or emptying the volume.
    ResumeVerticalMovement<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersWaterEvent` | `listenable(agent)` | 人が水に入ったときに届く。 |
| `AgentExitsWaterEvent` | `listenable(agent)` | 人が水から出たときに届く。 |
| `VerticalFillingCompletedEvent` | `listenable(tuple())` | いちばん上まで満ちたときに届く。 |
| `VerticalEmptyingCompletedEvent` | `listenable(tuple())` | 空になったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Reset` | 水位を*Default Vertical Water Percentage*の値に戻す。 |
| `BeginVerticalEmptying` | 水を減らし始める。 |
| `BeginVerticalFilling` | 水を増やし始める。いちばん上まで満ちる。 |
| `StopVerticalMovement` | 水位の動きを止める。 |
| `ResumeVerticalMovement` | 止めた水位の動きを再開する。 |
