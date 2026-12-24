# light_component

> 要約: Scene Graphの明かりすべての基底クラスです。種類を問わずに点けたり消したり、色を変えたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
停電で部屋中の明かりを消す、警報ですべてを赤くする、のように、種類の違う明かりをまとめて操作するときに、この型で取り出します。この型そのものは`entity`に付けられません。置くのは、次のどれかです。

| 種類 | 光り方 |
| --- | --- |
| [sphere_light_component](../sphere_light_component/README.md) | 電球のように四方へ |
| [capsule_light_component](../capsule_light_component/README.md) | 蛍光灯のように細長い光源から |
| [spot_light_component](../spot_light_component/README.md) | 懐中電灯のように円すい形に |
| [rect_light_component](../rect_light_component/README.md) | 画面や窓のように四角い面から |
| [directional_light_component](../directional_light_component/README.md) | 太陽のように、全体へ同じ向きに |

## 使い方
部屋の`entity`の下にある明かりをまとめて消し、警報の色で点け直す例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 部屋の親になるentityに付ける
room_lights_component<public> := class<final_super>(component):

    @editable
    BlackoutSeconds:float = 2.0

    # 事件が起きたときにspawnする
    PlayAlarm<public>()<suspends>:void =
        Lights := for (Light : Entity.FindDescendantComponents(light_component)):
            Light
        for (Light : Lights):
            Light.Disable()
        Sleep(BlackoutSeconds)
        for (Light : Lights):
            set Light.ColorFilter = NamedColors.Red
            Light.Enable()
```

## 動きと注意点
- 明るさの`Intensity`は、ここにはありません。明るさを変えるときは、`spot_light_component`のように種類の名前で取り出します。太陽の光だけは名前も単位も違い、`Illuminance`です。
- `ColorFilter`は、光の前に置く色ガラスのように働きます。濃い色ほど光が減るので、赤くしたら暗くなったと感じたら、明るさを上げて補います。
- 影を落とさない明かりでよければ、`CastShadows`を`false`にします。飾りの小さな明かりが多いときに試す設定です。
- `Disable`しても、色や明るさの設定は残ります。`Enable`すると、同じ設定で点きます（v44.00）。
- シーンに入っていない明かりは、`IsEnabled[]`が失敗します（v44.00）。作っただけの明かりを調べて「消えている」と判断しないようにします。

## 宣言
```verse
# Base class for light components in the SceneGraph.
# 
# Dependencies:
# * `transform_component` on the entity positions the light.
# 
# Examples of components implementing `light_component`:
# * `directional_light_component`
# * `capsule_light_component`
# * `sphere_light_component`
# * `rect_light_component`
# * `spot_light_component`
light_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    # Whether the light should cast any shadows.
    var CastShadows<public>:logic = external {}

    # Set the filter color of the light. This acts as a colored filter in front of the light source. Note that this can change the light's effective intensity. In normalized range 0-1.
    var ColorFilter<public>:color = external {}

    # Multiplier on specular highlights. Can be used to artistically remove highlights mimicking polarizing filters or photo touch up. Any value besides 1.0 is not physical. 0.0 means no specular contribution from this light.
    var SpecularScale<public>:float = external {}

    # Multiplier on diffuse lighting. Any value besides 1.0 is not physical. 0.0 means no diffuse contribution from this light.
    var DiffuseScale<public>:float = external {}

    # Enables rendering of this light.
    Enable<native><override>():void

    # Disables rendering of this light.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ColorFilter` | `color` | 光の色。 |
| `CastShadows` | `logic` | 影を落とすか。 |
| `DiffuseScale` | `float` | 物の表面を照らす強さの倍率。1が自然な状態。 |
| `SpecularScale` | `float` | つやのある面の照り返しの倍率。0で照り返しが消える。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` / `Disable` | 点ける / 消す。もう一度呼んでも変わらない。 |
| `IsEnabled` | 点いているなら成功する。 |

## 関連
- [点滅する明かり](../../../uefn/06_Samples/BlinkingLight.md)
- [ライティングと画質](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
