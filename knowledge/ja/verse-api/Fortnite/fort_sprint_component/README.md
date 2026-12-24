# fort_sprint_component

> 要約: ダッシュの速さ、減るエネルギー、ドアへの体当たりを決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
役ごとにダッシュの性能を変えたり、ダッシュを禁止したりするときに使います。普通に走る速さは[fort_locomotion_component](../fort_locomotion_component/README.md)なので、足を速くしたいだけなら、まずそちらを変えます。

## 使い方
鬼ごっこで、逃げる側は疲れずに走れて、鬼は速いけれど長くは続かない、という差を付ける例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

tag_role<public> := enum{Runner, Tagger}

# 役が決まったとき。Bodyはキャラクターのentity
ApplySprintRole<public>(Body:entity, Role:tag_role):void =
    if (Sprint := Body.GetComponent[fort_sprint_component]):
        case (Role):
            tag_role.Runner =>
                Sprint.SetSprintSpeed(770.0)
                Sprint.SetSprintEnergyCost(0.0)
                Sprint.SetShoulderBash(false)
            tag_role.Tagger =>
                Sprint.SetSprintSpeed(900.0)
                Sprint.SetSprintEnergyCost(30.0)
                Sprint.SetShoulderBash(true)
```

どちらの役でも同じ項目をすべて書いているのは、途中で役が入れ替わるためです。速さを鬼のときだけ書くと、逃げる側に戻った人が900のまま残ります。770はデフォルトの速さです。

デフォルトでは、ダッシュ中は1秒に15、ダッシュ中のジャンプは1回に20のエネルギーを使います。`SetSprintEnergyCost`を0にしても、ジャンプの分は減ります。まったく疲れなくしたいなら、`SetSprintJumpEnergyCost`も0にします。

ダッシュ中だけ足音を大きくする、風の音を鳴らす、といった演出は、`EnterSprintEvent`と`ExitSprintEvent`の組で始めて止めます。

## 動きと注意点
- デフォルトの速さは770で、走る速さ550の1.4倍です。走る速さを770より上げるなら、ダッシュも一緒に上げないと、ダッシュしたほうが遅くなります。
- `SetShoulderBash(false)`にすると、ダッシュしたまま閉じたドアを破れなくなります。ドアで時間を稼がせたい追いかけっこで役に立ちます。
- 数値はv44.00で標準のキャラクターから読んだ値です。リスポーンするとデフォルトに戻るので、役の設定は出てくるたびに設定し直します（[書き方](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating sprint settings to drive Fortnite sprinting movement
fort_sprint_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while sprinting, in cm/s.
    var<private> SprintSpeed<native><public>:float = external {}

    SetSprintSpeed<native><public>(NewSprintSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Sets the maximum acceleration, which is the rate of change of velocity.
    var<private> SprintAcceleration<native><public>:float = external {}

    SetSprintAcceleration<native><public>(NewAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Energy consumption per second, when actively Sprinting.
    var<private> SprintEnergyCost<native><public>:float = external {}

    SetSprintEnergyCost<native><public>(NewSprintEnergyCost:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Energy consumed each time the character jumps while sprinting.
    var<private> SprintJumpEnergyCost<native><public>:float = external {}

    SetSprintJumpEnergyCost<native><public>(NewSprintJumpEnergyCost:float)<transacts>:void

    @editable {}
    # Determines if a character can shoulder bash through closed doors while sprinting.
    var<private> ShoulderBash<native><public>:logic = external {}

    SetShoulderBash<native><public>(NewShoulderBash:logic)<transacts>:void

    EnterSprintEvent<native><public>:listenable(entity) = external {}

    ExitSprintEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SprintSpeed` `@editable` | `float` | ダッシュの速さ（cm/秒、デフォルト770）。 |
| `SprintAcceleration` `@editable` | `float` | ダッシュ中の加速の上限（cm/秒²、デフォルト700）。 |
| `SprintEnergyCost` `@editable` | `float` | ダッシュ中に1秒ごとに減るエネルギー（デフォルト15）。 |
| `SprintJumpEnergyCost` `@editable` | `float` | ダッシュ中のジャンプ1回で減るエネルギー（デフォルト20）。 |
| `ShoulderBash` `@editable` | `logic` | ダッシュで閉じたドアを破れるか（デフォルト`true`）。 |
| `EnterSprintEvent` | `listenable(entity)` | ダッシュを始めたときに届く。 |
| `ExitSprintEvent` | `listenable(entity)` | ダッシュが終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetSprintSpeed` | ダッシュの速さを変える（0〜10000）。 |
| `SetSprintAcceleration` | 加速の上限を変える（0〜100000）。 |
| `SetSprintEnergyCost` | 1秒ごとに減るエネルギーを変える（0〜10000）。 |
| `SetSprintJumpEnergyCost` | ジャンプ1回で減るエネルギーを変える（0〜10000）。 |
| `SetShoulderBash` | ドアを破れるかを変える。 |
| `Enable` / `Disable` | ダッシュできるようにする / 禁止する。 |
| `IsEnabled` | ダッシュできるなら成功する。 |

## 関連
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_slide_component](../fort_slide_component/README.md)
- [ダッシュの制御（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-sprint-component/)
