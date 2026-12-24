# capsule_light_component

> 要約: 細長い光源から、周り全体を照らす明かりです。蛍光灯やネオン管のような光に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
丸い電球なら[sphere_light_component](../sphere_light_component/README.md)、天井のパネルのような平たい面なら[rect_light_component](../rect_light_component/README.md)が向いています。

## 使い方
何度かちらついてから点く蛍光灯の例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# capsule_light_componentと同じentityに付ける
fluorescent_tube_component<public> := class<final_super>(component):
    @editable
    TubeLengthCentimeters:float = 120.0

    @editable
    FlickerCount:int = 4

    # 明かりは最初から点いているので、消した状態で始める
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[capsule_light_component]):
            Light.Disable()

    # スイッチを入れたときにspawnする
    TurnOn<public>()<suspends>:void =
        if (Light := Entity.GetComponent[capsule_light_component]):
            set Light.SourceLength = TubeLengthCentimeters
            set Light.SourceRadius = 2.0
            for (Index := 1..FlickerCount):
                Light.Enable()
                Sleep(0.05)
                Light.Disable()
                Sleep(0.1)
            Light.Enable()
```

光源は`entity`の上方向（Z軸）に伸びます。天井に横向きで付けたい場合は、`entity`を90度倒します。

## 動きと注意点
- 付けた時点で点灯しています。消えた状態から始めるなら、上のように`OnBeginSimulation`で`Disable`します。
- `SourceLength`と`SourceRadius`は、光源そのものの長さと太さです。どちらも0にすると、一点から光る明かりになります。
- 光源の形が影を落とす物にめり込むと、影が乱れることがあります。蛍光灯のメッシュより、少し小さめにします。
- `AttenuationRadius`は、広いほど処理が重くなります。`option{800.0}`のように包んで入れます。

## 宣言
```verse
# A `capsule_light_component` emits light in all directions into the scene from a capsule shaped source with a specified radius and length. A radius and length of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions and need an elongated source shape, such as a long light bulb.
capsule_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source capsule shape in centimeters around the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # Length of the source capsule shape in centimeters along the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceLength<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Intensity` | `float` | 明るさ（カンデラ）。`ColorFilter`を掛ける前の値。 |
| `AttenuationRadius` | `?float` | 光が届く範囲（cm）。 |
| `SourceRadius` | `float` | 光源の半径（cm）。 |
| `SourceLength` | `float` | 光源の長さ（cm）。 |

## 関連
- [light_component](../light_component/README.md)
- [点滅する明かり](../../../uefn/06_Samples/BlinkingLight.md)
