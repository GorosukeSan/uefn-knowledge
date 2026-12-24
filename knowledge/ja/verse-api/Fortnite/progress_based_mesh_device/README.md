# progress_based_mesh_device

> 要約: 進み具合に合わせてメッシュが切り替わるデバイスです。たまっていくタンクや、少しずつ建つ建物を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
進み具合を、数字ではなく見た目で伝えたいときに使います。どの進み具合でどのメッシュを出すかは、詳細パネルの「Visuals」のカテゴリーで決めます。

## 使い方
進み方は2通りあります。素材を1個入れるたびに増やすように、決まった量を足すなら`CurrentProgress`を直接書き換えます。時間に合わせて増減させるなら、速さを決めて`ProgressState`を切り替えます。

次の例は後者で、エリアに人がいる間だけタンクがたまり、いなくなると減っていきます。満タンになったら扉が開きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

fill_tank_device := class(creative_device):

    @editable
    ChargeArea:volume_device = volume_device{}

    @editable
    Tank:progress_based_mesh_device = progress_based_mesh_device{}

    @editable
    Door:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 誰もいない、空の状態から始める
        set Tank.ProgressState = progress_device_state.Pause
        set Tank.CurrentProgress = 0.0
        set Tank.ProgressTarget = 100.0
        set Tank.ProgressRate = 10.0
        set Tank.RegressRate = 5.0
        set Subscriptions = array:
            ChargeArea.AgentEntersEvent.Subscribe(OnEntered)
            ChargeArea.AgentExitsEvent.Subscribe(OnExited)
        Tank.FillEvent.Await()
        # 満タンのまま止める
        CancelSubscriptions()
        set Tank.ProgressState = progress_device_state.Pause
        Door.Disable()

    OnEnd<override>():void =
        CancelSubscriptions()

    CancelSubscriptions():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        set Tank.ProgressState = progress_device_state.Progress

    OnExited(Agent:agent):void =
        if (ChargeArea.GetAgentsInVolume().Length = 0):
            set Tank.ProgressState = progress_device_state.Regress
```

速さは1秒あたりの量です。目標が100で`ProgressRate`が10なら、10秒で満タンになります。`FillEvent`は目標に届いたとき、`EmptyEvent`は0になったときに届くので、毎回`CurrentProgress`を見張る必要はありません。

出た人の処理で`GetAgentsInVolume`を調べているのは、1人が出ても、まだ残っている人がいるかもしれないためです。退出やテレポートでは「出た」イベントが来ないことがあり、そのときはだれもいなくてもたまり続けます。確実に止めたいなら、イベントの代わりに`GetAgentsInVolume`を0.5秒ごとなどに調べて切り替えます。

## 動きと注意点
- `CurrentProgress`は、0から`ProgressTarget`までに収められます。目標を今の値より下げると、今の値も目標まで下がります。
- `ProgressChangeEvent`は値が変わるたびに届きます。段階が変わったときだけ演出を出すなら、メッシュが切り替わったときの`ProgressThresholdCrossEvent`を使います。
- 切り替えるのではなく、一つのメッシュで液体が増えるように見せる方法もあります。マテリアルに`FillAmount`というパラメータを作ると、進み具合が0〜1で入ります（[従来デバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)）。

## 宣言
```verse
# This device is used to associate changes in progression with a mesh transition. As the device's progression changes, it will transition between a set of defined meshes.
# The ThresholdMesh field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
progress_based_mesh_device<public> := class<concrete><final>(creative_device_base):
    # This value maps to the 'ProgressTarget' user option.
    #  The target Progress goal of this value.
    #  Setting this value will clamp it between 0 and 100.
    #  If 'ProgressTarget' is set to a value lower than 'CurrentProgress', 'CurrentProgress' will be clamped to 'ProgressTarget', and fire any threshold related events.
    var ProgressTarget<public>:float = external {}

    # The current progress this device has made towards its ProgressTarget.
    #  This value will be clamped between 0 and Progress Target.
    #  Modifying this value will cause changes Mesh Changes corresponding to your defined ThresholdMeshes.
    var CurrentProgress<public>:float = external {}

    # The current state of this device.
    var ProgressState<public>:progress_device_state = external {}

    # This value maps to the 'ProgressRate' user option.
    #  When this device is in the Progress state, 'CurrentProgress' will be increased by this value per second until it reaches the 'ProgressTarget'.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var ProgressRate<public>:float = external {}

    # This value maps to the 'RegressRate' user option.
    #  When this device is in the Regress state, 'CurrentProgress' will be decreased by this value per second until it reaches the 0.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var RegressRate<public>:float = external {}

    # This event is fired whenever 'CurrentProgress' reaches the 'ProgressTarget'.
    FillEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' reaches 0.
    EmptyEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' value gets changed, whether through direct modification, or as a result of the Progress or Regress state.
    ProgressChangeEvent<public>:listenable(float) = external {}

    # # This event fires whenever this device changes meshes as a result of 'CurrentProgress' value causing a new Threshold to be met.
    #  The ThresholdMeshe field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
    ProgressThresholdCrossEvent<public>:listenable(float) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ProgressTarget` | `float` | 目標の値（0〜100）。 |
| `CurrentProgress` | `float` | 今の進み具合。変えると、段階に合わせてメッシュが切り替わる。 |
| `ProgressState` | `progress_device_state` | 進む・戻る・止まるのどの状態か。 |
| `ProgressRate` | `float` | `Progress`のとき、1秒に増える量。 |
| `RegressRate` | `float` | `Regress`のとき、1秒に減る量。 |
| `FillEvent` | `listenable(tuple())` | 目標に届くたびに届く。 |
| `EmptyEvent` | `listenable(tuple())` | 0になるたびに届く。 |
| `ProgressChangeEvent` | `listenable(float)` | 進み具合が変わるたびに届く。 |
| `ProgressThresholdCrossEvent` | `listenable(float)` | 段階が変わって、メッシュが切り替わるたびに届く。 |
