# prop_mover_device

> 要約: 置いてあるプロップを、決めた距離だけまっすぐ動かすデバイスです。人やほかの物に当たったことも知らせてくれます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
リフト、せり出す壁、迫ってくる障害物のように、プロップを動かしつつ、当たった人に反応させたいときに使います。プレイヤーを押しのける、当たったら止まる・引き返す、といった動きは詳細パネルで選べます（[動く床と障害物](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)の4）。

動きを1フレームずつ作り込みたい、曲がった道を進ませたいという場合は、`creative_prop`の`MoveTo`か、Scene Graphの[往復する足場](../../../uefn/06_Samples/MovingPlatform.md)の方が向いています。

## 使い方
レバーを引くと壁が迫り、人に当たったら元の位置へ戻る仕掛けです。当たった人には、ダメージ用の合図を送ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

closing_wall_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # 壁のプロップにつないでおく
    @editable
    WallMover:prop_mover_device = prop_mover_device{}

    @editable
    HitTrigger:trigger_device = trigger_device{}

    # 動く距離（m）と速さ（m/秒）
    @editable
    DistanceMeters:float = 12.0

    @editable
    SpeedMetersPerSecond:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        WallMover.SetTargetDistance(DistanceMeters)
        WallMover.SetTargetSpeed(SpeedMetersPerSecond)
        set Subscriptions = array:
            Lever.InteractedWithEvent.Subscribe(OnLeverPulled)
            WallMover.AgentHitEvent.Subscribe(OnAgentHit)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLeverPulled(Agent:agent):void =
        WallMover.Begin()

    # Agent は壁に当たった人
    OnAgentHit(Agent:agent):void =
        WallMover.End()
        WallMover.Reset()
        HitTrigger.Trigger(Agent)
```

詳細パネルの「最初から移動する」（*Should Move From Start*）は、デフォルトでオンです。オフにしておかないと、レバーを引く前に壁が動き出します。ぶつかったときのダメージも、「衝突時のプレイヤーダメージ」（*Player Damage On Collision*）に10が入っています。合図の先でダメージを与えるなら、0にしておきます。

誰にも当たらなかったときは、壁は12m先で止まったままになります。端まで着いたときも元の位置へ戻すなら、「終点到達時のアクション」（*Path Complete Action*）を「リセット」にします。

`SetTargetDistance`はメートル、`SetTargetSpeed`は毎秒メートルです。置いたままの値は、20mと毎秒5mでした（v44.00）。Verseの座標はcmなので、計算した距離を渡すときは100で割ります。

`Begin`で動き始め、`End`で止まり、`Reset`で最初の位置へ戻ります。`Reverse`は進む向きを逆にする関数で、`Advance`はそれまでの動きを忘れて、設定どおりに前へ進めます。

### 着いたのか、止められたのか
目的地に着いたときに届くのは`FinishedEvent`です。`EndedEvent`は動きが終わったときに届きます。リフトが着いてから扉を開ける、という処理は`FinishedEvent`につなぎます。

### 当たった相手で分ける
`AgentHitEvent`は当たった人を渡します。クリーチャーや動物、NPCに当たったときは`AIHitEvent`、ほかのプロップなら`PropHitEvent`で、こちらは相手を渡しません。

## 動きと注意点
- `BeganEvent`が届かないときは、動かすプロップがつながっているかを見てください。つながっていないデバイスでは、`Begin`や`End`を呼んでもエラーは出ず、`BeganEvent`も`EndedEvent`も届きませんでした（v44.00）。
- 距離と速度には下限があり、負の数を渡すと、どちらも0.25になりました（v44.00）。逆向きに動かすのは負の距離ではなく、`Reverse`です。
- `EnabledEvent`と`DisabledEvent`は、状態が変わったときだけ届きます。有効なデバイスにもう一度`Enable`を呼んでも届きません（v44.00）。

## 宣言
```verse
# Used to move around a building or prop, and customize responses to various collision event types.
prop_mover_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is enabled.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is disabled.
    DisabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement begins.
    BeganEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement ends.
    EndedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop reaches its destination.
    FinishedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop changes its direction.
    MovementModeChangedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits an `agent`.
    # Sends the `agent` hit by the prop.
    AgentHitEvent<public>:listenable(agent) = external {}

    # Signaled when the prop hits a creature, animal, or NPC.
    AIHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits another prop.
    PropHitEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Moves the prop to its original position.
    (/Fortnite.com/Devices/prop_mover_device:)Reset<public>():void = external {}

    # Begins the prop moving.
    Begin<public>():void = external {}

    # Ends the prop moving.
    End<public>():void = external {}

    # Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement.
    Advance<public>():void = external {}

    # Reverses the prop's moving direction.
    Reverse<public>():void = external {}

    # Sets the total distance (in meters) that the prop will move.
    SetTargetDistance<public>(InDistance:float):void = external {}

    # Returns the total distance (in meters) that the prop will move.
    GetTargetDistance<public>()<transacts>:float = external {}

    # Sets the speed (in meters per second) at which the prop will move to its destination.
    SetTargetSpeed<public>(Speed:float):void = external {}

    # Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
    GetTargetSpeed<public>()<transacts>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EnabledEvent` | `listenable(tuple())` | 有効になったときに届く。 |
| `DisabledEvent` | `listenable(tuple())` | 無効になったときに届く。 |
| `BeganEvent` | `listenable(tuple())` | 動き始めたときに届く。 |
| `EndedEvent` | `listenable(tuple())` | 動きが終わったときに届く。 |
| `FinishedEvent` | `listenable(tuple())` | 目的地に着いたときに届く。 |
| `MovementModeChangedEvent` | `listenable(tuple())` | 進む向きが変わったときに届く。`Advance`でも届いた（v44.00）。 |
| `AgentHitEvent` | `listenable(agent)` | プロップがプレイヤーなどに当たったときに届く。当たった相手を渡す。 |
| `AIHitEvent` | `listenable(tuple())` | プロップがクリーチャー・動物・NPCに当たったときに届く。 |
| `PropHitEvent` | `listenable(tuple())` | プロップが別のプロップに当たったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Reset` | プロップを元の位置へ戻す。 |
| `Begin` | 動かし始める。 |
| `End` | 動きを止める。 |
| `Advance` | それまでの動きに関係なく、デバイスの設定どおりにプロップを前へ動かす。 |
| `Reverse` | 進む向きを逆にする。 |
| `SetTargetDistance` | 動く距離（メートル）を設定する。 |
| `GetTargetDistance` | 動く距離（メートル）を返す。 |
| `SetTargetSpeed` | 速さ（メートル毎秒）を設定する。 |
| `GetTargetSpeed` | 速さ（メートル毎秒）を返す。 |

## 関連
- [動く小道具の見せ方](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
- [往復する足場](../../../uefn/06_Samples/MovingPlatform.md)
