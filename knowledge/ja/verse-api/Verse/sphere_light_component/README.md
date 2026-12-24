# sphere_light_component

> 要約: 四方八方を照らす明かりです。電球、たいまつ、光るアイテムのように、1か所から周りへ広がる光に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
点けたり消したりするだけなら、`light_component`として取り出して`Enable()`と`Disable()`を呼びます。明るさまで変えたいときは、`sphere_light_component`で取り出します。`Intensity`は`light_component`には無いためです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Random }

# sphere_light_component と同じ entity に付ける。たいまつのように揺らす
torch_flicker_component<public> := class<final_super>(component):
    # いちばん暗いときの倍率
    @editable
    DarkestRate:float = 0.6

    @editable
    ChangeSeconds:float = 0.12

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            OriginalIntensity := Light.Intensity
            defer:
                set Light.Intensity = OriginalIntensity
            loop:
                set Light.Intensity = OriginalIntensity * GetRandomFloat(DarkestRate, 1.0)
                Sleep(ChangeSeconds)
```

元の明るさを覚えてから、それに倍率を掛けています。エディタで決めた明るさを変えても、コードを直さずに済みます。

## 動きと注意点
付けた時点で点いています。最初は消しておきたいなら、`OnBeginSimulation`で`Disable()`します。

重さに効くのは`AttenuationRadius`です。digestによると、光の届く範囲が広いほど処理が重くなります。必要な所まで届く長さに絞ります。型は`?float`なので、`option{800.0}`のように包んで入れます。

`SourceRadius`は光る玉の大きさで、0なら点になります。玉が影を落とす物にめり込むと、影がおかしくなることがあるので、壁際では小さくします。

色は[light_component](../light_component/README.md)の`ColorFilter`で決めます。色を濃くすると、`Intensity`が同じでも暗く見えます。

## 宣言
```verse
# A `sphere_light_component` emits light in all directions into the scene from a spherical source shape with a specified radius. A radius of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions, such as a light bulb.
sphere_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Intensity` | 明るさ（カンデラ） |
| `AttenuationRadius` | 光が届く範囲（cm） |
| `SourceRadius` | 光る玉の半径（cm）。0なら点です |

## 関連
- [点滅する明かり](../../../uefn/06_Samples/BlinkingLight.md)
