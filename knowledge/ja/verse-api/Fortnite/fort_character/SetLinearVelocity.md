# fort_character.SetLinearVelocity

> 要約: キャラクターの速度をm/秒で直接決めます。打ち上げや吹き飛ばしに使えますが、効くのは物理が有効な島だけです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## 先に物理を確かめる
物理が無効な島では、エラーも出ずに何も起きません。`ApplyLinearImpulse`と`ApplyForce`も同じです。v44.10で、島設定の「物理演算を有効化」がオフの島で速度を入れると、`GetLinearVelocity()`は0のままで、位置も変わりませんでした。

物理を使わない島で打ち上げるなら、`movement_modulator_device`を使います（[ジャンプ台のサンプル](../../../uefn/06_Samples/JumpPad.md)）。決まった場所へ動かすだけなら[TeleportTo](TeleportTo.md)、走る速さを変えるなら[fort_locomotion_component](../fort_locomotion_component/README.md)が向いています。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 物理が有効な島で、押した人を上へ打ち上げる
launch_button_device := class(creative_device):
    @editable
    LaunchButton:button_device = button_device{}

    # 上向きの速さ（m/秒）
    @editable
    UpSpeed:float = 15.0

    OnBegin<override>()<suspends>:void =
        LaunchButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        spawn{Launch(Agent)}

    Launch(Agent:agent)<suspends>:void =
        if:
            Character := Agent.GetFortCharacter[]
            Start := Character.GetGlobalTransform()
            # 先に 30cm 浮かせておくと、地面に引っかからずに飛ぶ
            Character.TeleportTo[Start.Translation + vector3{Up := 30.0}, Character.GetGlobalViewTransform().Rotation]
        then:
            Character.SetLinearVelocity(vector3{Up := UpSpeed})
            Sleep(0.1)
            if (Character.GetLinearVelocity().Up <= 0.0):
                Print("打ち上がっていない。島の物理の設定を確かめる")
```

失敗を返さない関数なので、少し後の`GetLinearVelocity()`で効いたかどうかを見ています。速度はm/秒、位置はcmと、同じ関数の中で単位が違う点に気を付けてください。

地面にいる人を横へ飛ばすときは、この持ち上げが特に効きます。v44.10で前へ8m/秒を入れると、地面のままでは約20cmで止まり、50cm持ち上げてからなら約1.8m動きました。

## 3つの使い分け
- `SetLinearVelocity`（m/秒）: 今の速度を捨てて置き換えます。落下中でも同じ高さまで打ち上げたいときに向いています。
- `ApplyLinearImpulse`（N・秒）: 今の速度に一度だけ足します。速度を5m/秒ぶん変えたいなら、`5.0 * Character.GetMass()`を掛けた向きで渡します。
- `ApplyForce`（N）: 風のように押し続ける力です。押したい間、毎フレーム呼びます。

## 関連
- [移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [物理propの動かし方](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)
