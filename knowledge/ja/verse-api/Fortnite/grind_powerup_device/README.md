# grind_powerup_device

> 要約: どんな表面でも滑れるようにするパワーアップです。見た目と音の効果も付きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
坂を滑り下りるコースや、床を滑って逃げる鬼ごっこなど、レールのない場所でも滑らせたいときに使います。

## 使い方
スタートのトリガーを踏むと滑れるようになり、ゴールのトリガーを踏むと元に戻ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

slide_course_device := class(creative_device):

    # 坂の始まりに置く
    @editable
    StartTrigger:trigger_device = trigger_device{}

    # 坂の終わりに置く
    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Grind:grind_powerup_device = grind_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # ゴールに着かなかった人も、60秒で元に戻す
        Grind.SetDuration(60.0)
        set Subscriptions = array:
            StartTrigger.TriggeredEvent.Subscribe(OnStarted)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStarted(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Grind.Pickup(Agent)

    OnGoalReached(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Grind.Clear(Agent)
```

効果の時間はデフォルトでは3秒なので、例では始めに60秒へ延ばしています。パワーアップは島にも現れて、触れた人が拾えます。トリガーだけで付けたいときは、手の届かない場所に置きます。

この型だけの関数はありません。`Pickup`・`Clear`・`SetDuration`の動きは、親の[powerup_device](../powerup_device/README.md)で説明しています。`Clear`は、v41.20以降にアップロードしたプロジェクトで使えます。

## 宣言
```verse
# Used to let `agent`s slide on any surface with accompanying visual and audio effects.
grind_powerup_device<public> := class<concrete><final>(powerup_device):
```

## 関連
- [powerup_device](../powerup_device/README.md)
