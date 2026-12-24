# rect_light_component

> 要約: 四角い面から照らす明かりです。モニター、窓、天井の照明パネルのように、光る面に幅がある物に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
光るマテリアルを貼った画面の前に置くと、画面の光が部屋に広がっているように見せられます。面の大きさは`SourceWidth`と`SourceHeight`で、画面のメッシュに合わせます。

## 使い方
電源を入れると、画面の大きさに合わせた光が少しずつ明るくなるモニターの例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# rect_light_componentと同じentityに付ける
monitor_light_component<public> := class<final_super>(component):

    @editable
    ScreenWidthCentimeters:float = 160.0

    @editable
    ScreenHeightCentimeters:float = 90.0

    @editable
    WarmUpSeconds:float = 0.5

    # 明かりは最初から点いているので、消した状態で始める
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[rect_light_component]):
            Light.Disable()

    # 電源を入れたときにspawnする
    TurnOn<public>()<suspends>:void =
        if (Light := Entity.GetComponent[rect_light_component]):
            FullIntensity := Light.Intensity
            set Light.SourceWidth = ScreenWidthCentimeters
            set Light.SourceHeight = ScreenHeightCentimeters
            set Light.Intensity = 0.0
            Light.Enable()
            Steps := 10
            for (Step := 1..Steps):
                Sleep(WarmUpSeconds / (Steps * 1.0))
                set Light.Intensity = FullIntensity * (Step * 1.0) / (Steps * 1.0)
```

## 動きと注意点
- 付けた時点で点灯しています。消えた状態から始めるなら、上のように`OnBeginSimulation`で`Disable`します。
- 横に漏れる光は、`BarnDoorAngleDegrees`と`BarnDoorLength`で抑えます。舞台照明の縁に付ける遮光板（バーンドア）と同じ働きで、板の角度と長さを決めます。
- `TurnOn`は、明るくなりきる前にもう一度呼ばないようにします。途中の暗い値を、元の明るさとして覚えてしまうためです。
- 光源の四角が影を落とす物にめり込むと、影が乱れることがあります。モニターのメッシュより少し手前に置きます。
- この`component`が足すのは、周りへ広がる光です。光って見える画面そのものは、メッシュのマテリアルで作ります。

## 宣言
```verse
# A `rect_light_component` emits light into the scene from a rectangular plane with a specified width and height. You can use these
# to simulate any kind of light sources that have rectangular areas, such as televisions or monitor screens, overhead lighting
# fixtures, or wall sconces.
rect_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # The width of the light source rect, in centimeters. Note that light source shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceWidth<public>:float = external {}

    # The height of the light source rect, in centimeters. Note that light source's shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceHeight<public>:float = external {}

    # The angle of the barn door in degrees attached to the light source rect. Clamped between 0.0 and 90.0 degrees.
    var BarnDoorAngleDegrees<public>:float = external {}

    # The length of the barn door attached to the light source rect, in centimeters.
    var BarnDoorLength<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Intensity` | `float` | 明るさ（カンデラ）。 |
| `SourceWidth` / `SourceHeight` | `float` | 光る面の幅と高さ（cm）。 |
| `BarnDoorAngleDegrees` | `float` | 遮光板の角度（0〜90度）。 |
| `BarnDoorLength` | `float` | 遮光板の長さ（cm）。 |
| `AttenuationRadius` | `?float` | 光が届く範囲（cm）。広いほど重い。 |

## 関連
- [light_component](../light_component/README.md)
- [面で照らす明かり（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/light/rect-light-component/)
