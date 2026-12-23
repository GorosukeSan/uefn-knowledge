# 踏んだら打ち上げるジャンプ台

> 要約: 場所ごとに強さの違うジャンプ台を、Verseの設定だけで増やしたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# ジャンプ台 1 つ分の設定
jump_pad_setting := class<concrete>:
    # 踏む場所
    @editable
    Trigger:trigger_device = trigger_device{}

    # 前へ押す強さ
    @editable
    ForwardPower:float = 0.0

    # 上へ押す強さ
    @editable
    UpPower:float = 1500.0

jump_pad_listener := class:
    Owner:jump_pad_device
    Setting:jump_pad_setting

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Owner.Launch(Agent, Setting)

jump_pad_device := class(creative_device):
    # 打ち上げる力を与える仕掛け。全部のジャンプ台で 1 つを共有する
    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    @editable
    Pads:[]jump_pad_setting = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 続けて踏まれても使えるように待ち時間を無くし、速度の効果も外す
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
        for (Setting : Pads):
            Listener := jump_pad_listener{Owner := Self, Setting := Setting}
            set Subscriptions += array{Setting.Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Launch(Agent:agent, Setting:jump_pad_setting):void =
        Push := movement_modulator_impulse:
            Impulse := vector3{Forward := Setting.ForwardPower, Up := Setting.UpPower}
            ShouldUseInstigatorForward := true
            ShouldApplyUpwardImpulseToProps := false
        # 強さを入れ替えてから、踏んだ人にだけ適用する
        set Modulator.Impulse = option{Push}
        Modulator.Activate(Agent)
```

## 全体の流れ
1. 開始時に、共有するmovement_modulator_deviceの待ち時間と速度の効果を切ります。
2. 台ごとに、設定を持たせた`jump_pad_listener`でトリガーを購読します。
3. 踏まれたら、その台の強さを`Impulse`に入れます。
4. 踏んだ人にだけ`Activate`します。

「どこを踏んだか」はトリガー、「どう飛ばすか」は1つのデバイス、と役を分けています。台ごとに違うのは数値だけなので、台が増えても増えるのはトリガーと`Pads`の要素だけで、力を出すデバイスの設定は開き直さずに済みます。

## 解説
### 台1つ分の値をclassにまとめる
```verse
# 断片
jump_pad_setting := class<concrete>:
    # 踏む場所
    @editable
    Trigger:trigger_device = trigger_device{}
```
トリガーと強さを別々の配列にすると、並び順がずれたときに別の台の強さで飛びます。1つのclassにすれば、エディタで要素を足す・消すときも組のまま動きます。

`<concrete>`は、全部のフィールドに既定値があることを求める指定子です。エディタで`Pads`に要素を足すと既定値で作られるので、そろえておきます（[concrete](../../verse-language/concrete.md)）。

### どの台かは、購読する側が覚える
`TriggeredEvent`が渡すのは`?agent`だけです。`jump_pad_listener`に設定を持たせてそのメソッドを購読すると、踏まれた時点で強さが手元にあり、番号で引き直す必要がありません。

`MaybeAgent?`は、`agent`が入っていなければ失敗します。コードなどで`agent`なしに作動した場合は、何もせずに終わります（[trigger_device](../../verse-api/Fortnite/trigger_device/README.md)）。

### 共有するデバイスは、最初に余分な効果を切る
```verse
# 断片
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
```
`ResetDelay`は、作動してから次に使えるまでの秒数です。全部の台で1つを使うので、待ち時間が残っていると、別の台を直後に踏んだ人が飛ばない可能性があります。`Speed`は`?movement_modulator_speed`なので、`false`で「速度の効果なし」になります（[option](../../verse-language/option.md)）。

エディタの設定に任せず開始時に書いておくと、デバイスを置き直しても同じ条件で動きます。

### 入れ替えと適用の間で待たない
```verse
# 断片
        set Modulator.Impulse = option{Push}
        Modulator.Activate(Agent)
```
デバイスが持てる強さは1つだけです。`Launch`は`<suspends>`ではないので、この2行の間に待ちは入れられず、Verse側で別の台の処理が割り込んで強さを書き換えることはありません（[suspends](../../verse-language/suspends.md)）。ここに`Sleep`を足して遅れて飛ばす形にするなら、待った後で`Impulse`を入れるようにします。先に入れてから待つと、その間に踏まれた別の台の値で飛びます。

なお、`Activate`がその時点の`Impulse`を使うことは、実機では確かめていません。

### SetLinearVelocityではなくデバイスを使う
Verseから`fort_character`の速度を直接変える関数もありますが、島の物理が無効だと何も起きません。実機で試した島でも、地上・空中のどちらでも動きませんでした（[SetLinearVelocity](../../verse-api/Fortnite/fort_character/SetLinearVelocity.md)）。このサンプルがデバイスを経由しているのはそのためです。

## 置き方

1. このコードのcreative_deviceをレベルに置きます。
2. movement_modulator_deviceを1つ、プレイヤーが直接踏まない場所に置いて`Modulator`に入れます。
3. ジャンプ台にしたい場所にtrigger_deviceを置きます。
4. `Pads`に台の数だけ要素を足し、`Trigger`、`ForwardPower`、`UpPower`を入れます。強さの単位は確かめられていないので、小さい値と大きい値を試して決めてください。

## 「こうしたい」のとき

### 台の向きへ飛ばしたい

`ShouldUseInstigatorForward`をfalseにすると、踏んだ人の向きではなくデバイスの向きが前になります。向きの違う台がある場合は、デバイスを向きごとに分けてください。

```verse
# 断片
ShouldUseInstigatorForward := false
```

### 真上にだけ飛ばしたい

`ForwardPower`を0のままにして、`UpPower`だけ入れます。インパルスは前と上の成分だけが使われます。

### 踏んだ直後に少し速くもしたい

同じデバイスの`ApplyMovementSpeed`で、時間を区切った速度の効果も付けられます。

```verse
# 断片
Boost := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 2.0}
Modulator.ApplyMovementSpeed(Agent, Boost)
```

## 気をつけること

- 力を出すデバイスは、踏まれた場合にも自分の効果を出します。プレイヤーが触れない場所に置いてください。
- 離れた場所のデバイスから`Activate`して力が掛かるかは、まだ確かめていません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動き。

## 関連
[movement_modulator_device](../../verse-api/Fortnite/movement_modulator_device/README.md) ／ [CharacterMovementWorkarounds](../04_Gameplay_Platform/CharacterMovementWorkarounds.md) ／ [SpeedZone](SpeedZone.md)
