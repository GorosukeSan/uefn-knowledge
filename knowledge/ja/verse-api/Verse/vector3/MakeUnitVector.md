# vector3.MakeUnitVector

> 要約: 向きはそのままで、長さを1にした`vector3`を返す関数。2点のずれから「方向だけ」を取り出すときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
「相手の方へ2m進む」「中心から外側へ押し出す」のように、方向と距離を別々に決めたいときに使います。長さが1なので、掛けた数がそのまま距離になります。前へ3m・左へ4mのずれに使うと、`Forward`が0.6、`Left`が0.8になります。

## 長さ0のとき
長さ0の`vector3`には方向がありません。この関数は失敗を返さず、3成分とも`NaN`になります。`NaN`の位置をそのまま`SetGlobalTransform`へ渡してしまわないように、呼ぶ前に確かめます。

相手と同じ場所に立っている場合や、止まっている物の速度を渡した場合に起きます。次の例では、重なっているときに使う方向を決めておいて、そちらへ切り替えています。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 押した人の方へ、目印を装置から決まった距離だけ離して置く
direction_marker_device := class(creative_device):

    @editable
    AskButton:button_device = button_device{}

    @editable
    Marker:creative_prop = creative_prop{}

    # 装置から目印までの距離（cm）
    @editable
    MarkerDistance:float = 150.0

    OnBegin<override>()<suspends>:void =
        AskButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Center := GetGlobalTransform().Translation
            Direction := GetDirection(Center, Character.GetGlobalTransform().Translation)
            NewTransform := transform:
                Translation := Center + Direction * MarkerDistance
                Rotation := Marker.GetGlobalTransform().Rotation
                Scale := Marker.GetGlobalTransform().Scale
            Marker.SetGlobalTransform(NewTransform)

    # 重なっていて方向が決まらないときは、前を返す
    GetDirection(From:vector3, To:vector3)<reads>:vector3 =
        Offset := To - From
        if (Offset.IsAlmostZero[1.0]):
            vector3{Forward := 1.0}
        else:
            Offset.MakeUnitVector()
```

`IsAlmostZero`に渡した1.0は1cmです。ぴったり0だけでなく、ごく近いときも方向がふらつくので、少し余裕を持たせています。

`/UnrealEngine.com/Temporary/SpatialMath`の`MakeUnitVector[]`は、長さが0に近いと失敗します。古いコードを移すときに`[]`を`()`へ直すだけだと、失敗で分かれていた処理が消えるので、上のような確認を足してください。

## 宣言
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}
```

## 関連
- [vector3](README.md)
- [2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)
