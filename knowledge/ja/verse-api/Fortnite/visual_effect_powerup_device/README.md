# visual_effect_powerup_device

> 要約: 拾った人の体を光らせたり、輪郭線を付けたりするパワーアップです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
見つかった人や、旗を持っている人を、ほかのプレイヤーから見分けられるようにしたいときに使います。自分で作ったNiagaraを体に付ける使い方は、[キャラクターのエフェクト](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)の3にあります。

## 使い方
センサーのトリガーを踏んだ人を、20秒だけ光らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spotted_glow_device := class(creative_device):

    # 見つかる場所に置く
    @editable
    SensorTrigger:trigger_device = trigger_device{}

    @editable
    Glow:visual_effect_powerup_device = visual_effect_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Glow.SetDuration(20.0)
        set Subscriptions = array{SensorTrigger.TriggeredEvent.Subscribe(OnSpotted)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSpotted(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Glow.Pickup(Agent)
```

光（グロー）にするか輪郭線（アウトライン）にするかは、詳細パネルの「ビジュアル エフェクト」（*Visual Effect*）で選びます。色や、だれに見せるかも同じ所で決めます。Verseから変える関数はないので（v44.10）、2色を使い分けるならデバイスを2つ置きます。

`Pickup`や`SetDuration`など、パワーアップに共通する関数は[powerup_device](../powerup_device/README.md)にあります。

## 宣言
```verse
# Used to trigger a visual effect (a glow or an outline) when `agent`s pick it up.
visual_effect_powerup_device<public> := class<concrete><final>(powerup_device):
```

## 関連
- [powerup_device](../powerup_device/README.md)
- [キャラクターのエフェクト](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
