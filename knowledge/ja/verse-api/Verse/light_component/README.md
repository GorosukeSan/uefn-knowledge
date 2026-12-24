# light_component

> 要約: SceneGraph のライトコンポーネントの基底クラス（`enableable` を実装）。影の有無・色フィルターなどを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CastShadows` | `var CastShadows<public>:logic = external {}` | ライトが影を落とすかどうか。 |
| `ColorFilter` | `var ColorFilter<public>:color = external {}` | ライトのフィルタ色を設定する。光源の前に置く色付きフィルタのように働く。ライトの実際の強さが変わることがある点に注意。0～1 の正規化された範囲。 |
| `SpecularScale` | `var SpecularScale<public>:float = external {}` | スペキュラのハイライトに掛ける倍率。偏光フィルタや写真のレタッチのように、演出としてハイライトを消すのに使える。1.0 以外の値は物理的ではない。0.0 ならこのライトはスペキュラに寄与しない。 |
| `DiffuseScale` | `var DiffuseScale<public>:float = external {}` | 拡散反射のライティングに掛ける倍率。1.0 以外の値は物理的ではない。0.0 ならこのライトは拡散反射に寄与しない。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | ライトを有効にする。 |
| [Disable](Disable.md) | ライトを無効にする（消える）。 |
| [IsEnabled](IsEnabled.md) | ライトが有効なら成功。 |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Colors }

Tint(L:light_component):void =
    set L.ColorFilter = NamedColors.Orange
    set L.CastShadows = false
```
