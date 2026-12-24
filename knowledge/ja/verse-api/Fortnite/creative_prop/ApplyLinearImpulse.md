# creative_prop.ApplyLinearImpulse

> 要約: propに一瞬だけ力を加えて飛ばします。ボールを蹴る、箱を爆風で吹き飛ばす、といった1回きりの動きに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled.
ApplyLinearImpulse<native><public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## 使い方
単位はN·sで、「重さ（kg）×増やしたい速さ（m/秒）」にあたります。`GetMass`を掛けておけば、重いpropに替えても同じ速さで飛びます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンを押した人から見て奥へ、ボールを打ち出す
ball_launcher_device := class(creative_device):
    # 物理を使える prop を入れる
    @editable
    Ball:creative_prop = creative_prop{}

    @editable
    LaunchButton:button_device = button_device{}

    # 打ち出す速さ（m/秒）
    @editable
    LaunchSpeed:float = 12.0

    OnBegin<override>()<suspends>:void =
        Ball.SetDynamic(true)
        if (Ball.GetDynamic()?):
            LaunchButton.InteractedWithEvent.Subscribe(OnPressed)
        else:
            Print("この prop は物理で動かない")

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Away := Ball.GetGlobalTransform().Translation - Character.GetGlobalTransform().Translation
            Flat := vector3{Forward := Away.Forward, Left := Away.Left, Up := 0.0}
            # 真上に立っていて向きが決まらないときは、ここで失敗する
            Direction := Flat.MakeUnitVector().IsFinite[]
        then:
            Launch := (Direction + vector3{Up := 0.5}) * LaunchSpeed
            Ball.ApplyLinearImpulse(Launch * Ball.GetMass())
```

`ApplyLinearImpulse`は今の速度に足されます。転がってきたボールを打ち返すように、向きごと決め直したいときは`SetLinearVelocity`で速度を入れます。押し続けたいときは`ApplyForce`です。

## 何も起きないとき
物理を使えないpropでは、エラーも出ずに無視されます。`SetDynamic(true)`の後に`GetDynamic`を読むと分かり、`false`のままなら物理は動きません。島の設定で物理が有効か、そのpropが物理に対応しているかを見ましょう。

## 続けて動かすとき
目標の速さとの差を毎フレーム全部インパルスで足すと、反映が遅れる分だけ行き過ぎて暴れます。操縦のように続けて動かす物は、差に比例した`ApplyForce`で寄せてください（[書き方](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)）。

## 関連
- [creative_prop](README.md)
- [物理のpropを動かす](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)
