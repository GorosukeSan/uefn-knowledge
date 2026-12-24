# SpatialMath.CrossProduct

> 要約: 2つの方向のどちらにも垂直な方向を返す関数。「右にいるか左にいるか」を調べるときや、面の向きを求めるときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
正面にいるかどうかは`DotProduct`で分かりますが、左右の区別はつきません。前の方向と相手への方向の外積を取ると、相手が左なら`Up`が正、右なら負になります。

3点から面の向き（法線）を求めるときにも使います。返る長さは1とは限らないので、法線として使うなら`MakeUnitVector()`を掛けます。

## 使い方
ボタンを押した人が、装置の左右どちら側に立っているかを調べるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

which_side_device := class(creative_device):

    @editable
    CheckButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        CheckButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Base := GetGlobalTransform()
        if:
            Character := Agent.GetFortCharacter[]
            Offset := Character.GetGlobalTransform().Translation - Base.Translation
            not Offset.IsAlmostZero[1.0]
        then:
            Side := CrossProduct(Base.Rotation.GetForwardAxis(), Offset.MakeUnitVector()).Up
            if (Side > 0.1):
                Print("左側にいる")
            else if (Side < -0.1):
                Print("右側にいる")
            else:
                Print("正面か真後ろにいる")
```

2つの方向が同じ向きか真逆のときは、結果が(0, 0, 0)になります。真正面と真後ろは「左でも右でもない」ので、例では0.1の幅を持たせて別に扱っています。

## 順番と向き
渡す順番を逆にすると、結果の向きも逆になります。`Forward`と`Left`をこの順に渡すと`+Up`です。

X・Y・Zで書かれたコードを移すときは、同じ名前のこの関数ではなく`CrossProductLeftHanded`に置き換えます。左右の軸の符号が逆になっているため、同じ結果になるのはそちらです。`CrossProductLeftHanded`の結果は、いつも`CrossProduct`の逆向きになります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Returns the right-handed cross product of `V1` and `V2`.
CrossProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}
```

## 関連
- [SpatialMath](README.md)
- [2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)
