# storm_controller_device

> 要約: ストームを作る・消す・置き場所を変える、という機能をまとめた親の型です。実際に島へ置くのは、これを受け継いだデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
この型を直接作ることはできません（`<epic_internal>`）。`@editable`には、次のどちらかを書きます。

- [basic_storm_controller_device](../basic_storm_controller_device/README.md): 1フェーズだけのストーム。範囲をせばめるだけならこちらです。
- [advanced_storm_controller_device](../advanced_storm_controller_device/README.md): 何フェーズも続くストーム。フェーズごとの調整には[advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md)を組み合わせます。

どちらでも、このページの関数とイベントが同じように使えます。

## 使い方
合図のたびに、次の場所へストームを作り直す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

moving_storm_device := class(creative_device):

    @editable
    NextAreaTrigger:trigger_device = trigger_device{}

    @editable
    Storm:basic_storm_controller_device = basic_storm_controller_device{}

    # ストームの中心にしたい場所に置いた目印
    @editable
    Centers:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        for (Center : Centers):
            NextAreaTrigger.TriggeredEvent.Await()
            if (Storm.TeleportTo[Center.GetTransform()]):
                Storm.DestroyStorm()
                Storm.GenerateStorm()
```

コードからストームを出すときは、詳細パネルの「ゲーム開始時にストームを生成」（*Generate Storm On Game Start*）を「いいえ」にしておきます。

### ストームの中心を変える
`TeleportTo`や`MoveTo`でデバイスを動かしても、いま出ているストームは新しい場所へ向かいません。新しい場所が使われるのは、次に作るストームからです。

例の、動かす → `DestroyStorm` → `GenerateStorm`という順番は、2024年11月に試して中心を移せた手順です（[クラシックデバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)の4）。`Transform`を渡す形は目印の向きと大きさもデバイスに写すので、目印は1倍の大きさで置いておきます。

### 縮み終わるのを待つ
ストームの大きさが変わり終わると`PhaseEndedEvent`が届きます。終わった後の動きを決める詳細パネルの「終了時の挙動」（*On Finish Behavior*）と組み合わせて使います。

## 宣言
```verse
# Base class for various specialized storm devices. See also: * `basic_storm_controller_device` * `advanced_storm_controller_device`
storm_controller_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when storm resizing ends. Use this with the *On Finish Behavior* option for better controls.
    PhaseEndedEvent<public>:listenable(tuple()) = external {}

    # Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
    GenerateStorm<public>():void = external {}

    # Destroys the storm.
    DestroyStorm<public>():void = external {}

    # Teleports the `storm_controller_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `storm_controller_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `storm_controller_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PhaseEndedEvent` | `listenable(tuple())` | ストームの大きさが変わり終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GenerateStorm` | ストームを作る。「ゲーム開始時にストームを生成」は「いいえ」にしておく。 |
| `DestroyStorm` | ストームを消す。 |
| `TeleportTo` | デバイスを一瞬で動かす。出ているストームは動かない。 |
| `MoveTo` | デバイスを秒数をかけて動かす。出ているストームは動かない。 |

## 関連
- [クラシックデバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
