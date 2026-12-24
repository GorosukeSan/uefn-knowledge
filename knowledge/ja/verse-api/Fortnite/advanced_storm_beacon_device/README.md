# advanced_storm_beacon_device

> 要約: 何フェーズも続くストームの、1つのフェーズを調整するための目印です。[advanced_storm_controller_device](../advanced_storm_controller_device/README.md)と一緒に置いて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「最後は必ず城のまわりに縮む」のように、フェーズごとの場所や縮み方を自分で決めたいときに置きます。1フェーズだけのストームには要りません。

どのフェーズを受け持つか、大きさや時間をどうするかは詳細パネルで決めます。Verseからできるのは、ビーコンを動かすことだけです。

## 使い方
ストームを出す前に、最後の場所を候補の中から毎回ランダムに選びます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

random_final_circle_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Storm:advanced_storm_controller_device = advanced_storm_controller_device{}

    # 最後のフェーズを受け持つビーコン
    @editable
    FinalBeacon:advanced_storm_beacon_device = advanced_storm_beacon_device{}

    # 候補の場所に置いた目印
    @editable
    Candidates:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        StartTrigger.TriggeredEvent.Await()
        if:
            Center := Shuffle(Candidates)[0]
            FinalBeacon.TeleportTo[Center.GetTransform()]
        then:
            Storm.GenerateStorm()
```

動かすビーコンの「フェーズ」（*Phase*）には、最後のフェーズの番号を入れます。デフォルトは1です。1番目のフェーズの大きさはストームのデバイスが決めるので、ビーコンの「ストーム範囲」（*Storm Radius*）は使われません。「動きの挙動」（*Movement Behavior*）は、デフォルトの「ビーコンへ向かって動く」のままにします。

ストームのデバイスの詳細パネルでも、2つの設定を変えておきます。

- 「カスタムストームフェーズを使用する」（*Use Custom Storm Phases*）を「はい」にします。デフォルトの「いいえ」では、ビーコンを使わない10フェーズのストームになります。
- コードから出すので、「ゲーム開始時にストームを生成」（*Generate Storm On Game Start*）は「いいえ」にします。

動かすのは、必ず`GenerateStorm`より前です。すでに出ているストームは、ビーコンを動かしても新しい場所へ向かいません。

`MoveTo`は秒数をかけて動かす関数ですが、ストームの行き先を変えるだけなら途中の動きは見えなくてよいので、`TeleportTo`で足ります。

## 宣言
```verse
# Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
advanced_storm_beacon_device<public> := class<concrete><final>(creative_device_base):
    # Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `advanced_storm_beacon_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `TeleportTo` | ビーコンを一瞬で動かす。次に作るストームから効く。 |
| `MoveTo` | ビーコンを秒数をかけて動かす。次に作るストームから効く。 |

## 関連
- [storm_controller_device](../storm_controller_device/README.md)
