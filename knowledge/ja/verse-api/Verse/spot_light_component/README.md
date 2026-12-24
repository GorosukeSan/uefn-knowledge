# spot_light_component

> 要約: 1点から円すい形に照らす明かりです。懐中電灯、舞台の照明、見張りのサーチライトに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
照らす場所をはっきり見せたいときに選びます。周り全体を明るくしたいなら、[sphere_light_component](../sphere_light_component/README.md)のほうが向いています。

## 使い方
見つけたら光を絞って赤くし、見失ったら元に戻すサーチライトの例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# spot_light_componentと同じentityに付ける
searchlight_component<public> := class<final_super>(component):

    @editable
    LockedAngleDegrees:float = 12.0

    # 見張りの側がSignalする
    Found<public>:event() = event(){}
    Lost<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[spot_light_component]):
            NormalInner := Light.InnerConeAngleDegrees
            NormalOuter := Light.OuterConeAngleDegrees
            NormalColor := Light.ColorFilter
            # 見つけている途中で終わっても、元の光に戻す
            defer:
                set Light.InnerConeAngleDegrees = NormalInner
                set Light.OuterConeAngleDegrees = NormalOuter
                set Light.ColorFilter = NormalColor
            loop:
                Found.Await()
                set Light.InnerConeAngleDegrees = LockedAngleDegrees * 0.8
                set Light.OuterConeAngleDegrees = LockedAngleDegrees
                set Light.ColorFilter = NamedColors.Red
                Lost.Await()
                set Light.InnerConeAngleDegrees = NormalInner
                set Light.OuterConeAngleDegrees = NormalOuter
                set Light.ColorFilter = NormalColor
```

### 二つの角度
内側の円すい（`InnerConeAngleDegrees`）の中はいちばん明るく、外側（`OuterConeAngleDegrees`）へ向かって暗くなります。二つを近づけると縁のくっきりした舞台照明に、離すと柔らかい明かりになります。上のサーチライトが、内側を外側の8割にしているのはそのためです。

## 動きと注意点
- digestによると、内側は0〜80度、外側は1〜80度に収められます。それより広く照らしたいなら、ほかの種類の明かりにします。
- `AttenuationRadius`は光の届く長さで、広いほど処理が重くなります。`option{1500.0}`のように包んで入れます。
- 光っている円すいの見た目は、当たり判定ではありません。照らされた人を見つけるには、角度と距離を自分で計算します（[敵の視界を作る](../../../uefn/02_SceneGraphDesign/CustomNpcPerception.md)）。

## 宣言
```verse
# A `spot_light_component` emits light from a single point in a cone shape. The shape of the light is defined by two cones: the `InnerConeAngleDegrees`
# and `OuterConeAngleDegrees`. Within the `InnerConeAngleDegrees` the light achieves full brightness. As you go from the extent of the inner radius to the
# extents of the `OuterConeAngleDegrees` a falloff takes place, creating a penumbra, or softening around the `spot_light_component`'s disc of
# illumination. The Radius of the light defines the length of the cones. More simply, this will work like a flash light or stage can light.
spot_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # The light's inner cone shaped angle in degrees. Clamped between 0.0 and 80.0.
    var InnerConeAngleDegrees<public>:float = external {}

    # The light's outer cone shaped angle in degrees. Clamped between 1.0 and 80.0.
    var OuterConeAngleDegrees<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Intensity` | `float` | 明るさ（カンデラ）。 |
| `InnerConeAngleDegrees` | `float` | いちばん明るい範囲の角度。 |
| `OuterConeAngleDegrees` | `float` | 光が届く範囲の角度。 |
| `AttenuationRadius` | `?float` | 光が届く長さ（cm）。 |
| `SourceRadius` | `float` | 光源の半径（cm）。 |

## 関連
- [light_component](../light_component/README.md)
- [スポットライトの設定（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/light/spot-light-component/)
