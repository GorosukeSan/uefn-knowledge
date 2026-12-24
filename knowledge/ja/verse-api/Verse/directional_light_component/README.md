# directional_light_component

> 要約: 太陽や月のように、どこにいても同じ向きから届く明かりです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
屋外全体を照らすのに使います。どこに置いても照らし方は同じで、影はすべて平行になります。部屋の中だけを照らしたいなら、範囲のある[spot_light_component](../spot_light_component/README.md)などを使います。

## 使い方
夕方になるまで、少しずつ日差しを弱めて、赤みを足していく例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# directional_light_componentと同じentityに付ける
sunset_component<public> := class<final_super>(component):

    @editable
    SunsetSeconds:float = 60.0

    # 夕方の明るさ。昼の明るさに掛ける
    @editable
    EveningRate:float = 0.2

    # 夕方にしたいときにspawnする
    PlaySunset<public>()<suspends>:void =
        if (Sun := Entity.GetComponent[directional_light_component]):
            DayIlluminance := Sun.Illuminance
            StartTime := GetSimulationElapsedTime()
            var Progress:float = 0.0
            loop:
                set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / SunsetSeconds)
                set Sun.Illuminance = DayIlluminance * Lerp(1.0, EveningRate, Progress)
                set Sun.ColorFilter = color{R := 1.0, G := Lerp(1.0, 0.5, Progress), B := Lerp(1.0, 0.2, Progress)}
                if (Progress >= 1.0):
                    break
                Sleep(0.1)
```

## 動きと注意点
- 明るさは`Intensity`ではなく`Illuminance`で、単位もルクスです。ほかの明かりの数字をそのまま写しても、同じ明るさにはなりません。
- `SourceAngleDegrees`は、地上から見た光源の大きさです。デフォルトの0.5357度は太陽と同じで、大きくすると影の縁がぼけます。
- レベルに置いてある太陽と両方点いていると、影が2方向に出ます。どちらかに決めておきます。

## 宣言
```verse
# A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
directional_light_component<native><public> := class<final>(light_component):
    # Intensity of the light hitting the surface. In Lux (Lumen per square meter).
    var Illuminance<public>:float = external {}

    # Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun.
    var SourceAngleDegrees<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Illuminance` | `float` | 照らされる面の明るさ（ルクス）。 |
| `SourceAngleDegrees` | `float` | 光源の見かけの大きさ（度、デフォルト0.5357）。 |

## 関連
- [light_component](../light_component/README.md)
- [ライティングと画質](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
- [太陽の光の設定（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/light/directional-light-component/)
