# creative_prop.GetAnimationController

> 要約: propに「決まった動き」を持たせるための[animation_controller](../animation_controller/README.md)を取り出します。往復する床や回り続ける障害物など、同じ動きを続ける物に向いています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though this may change in the future. A few examples of props that cannot be animated yet are:
# * Walls attached to buildings
# * Treasure chests
# * Loot llamas
(Prop:creative_prop).GetAnimationController<public>()<transacts><decides>:animation_controller = external {}
```

## 使い方
動きを`keyframe_delta`で書いて`SetAnimation`に渡し、`Play`で始めます。次の例は、6m横へ往復する床を、レバーで止めたり動かしたりします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 往復する床。レバーを引くたびに、止まる・動くを切り替える
shuttle_floor_device := class(creative_device):
    @editable
    Platform:creative_prop = creative_prop{}

    @editable
    LeverButton:button_device = button_device{}

    # 動く向きと距離（cm）
    @editable
    Travel:vector3 = vector3{Left := 600.0}

    @editable
    TravelSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        if (Controller := Platform.GetAnimationController[]):
            Step := keyframe_delta:
                DeltaTransform := transform{Translation := Travel}
                Time := TravelSeconds
                Interpolation := InterpolationTypes.EaseInOut
            Controller.SetAnimation(array{Step}, ?Mode := animation_mode.PingPong)
            loop:
                Controller.Play()
                LeverButton.InteractedWithEvent.Await()
                Controller.Pause()
                LeverButton.InteractedWithEvent.Await()
        else:
            Print("この prop はアニメーションできない")
```

`DeltaTransform`は目的地ではなく、前の位置からの差です。`animation_mode.PingPong`は来た道を戻って往復し、`Loop`は最初に戻ってくり返し、`OneShot`は1回で終わります。

## 失敗するとき
建物の壁、宝箱、ロットラマのように、アニメーションできないpropでは失敗します。欄にpropを入れていないときも失敗します。置いた木箱では取れました（v44.00）。ほかのpropに替えて試すか、`MoveTo`で動かします。

## MoveToとの違い
扉やエレベーターのように、着いてから次の処理をしたい物は`MoveTo`の方が順番に書けます。同じpropに両方を使うと、`MoveTo`を呼んだ時点でアニメーションが止まるので、どちらかに決めておきます。

## 関連
- [keyframe_delta](../keyframe_delta/README.md)
- [animation_mode](../animation_mode/README.md)
- [動く床のサンプル](../../../uefn/06_Samples/MovingPlatform.md)
