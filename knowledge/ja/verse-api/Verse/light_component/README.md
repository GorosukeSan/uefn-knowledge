# light_component

> 要約: SceneGraph のライトコンポーネントの基底クラス（`enableable` を実装）。影の有無・色フィルターなどを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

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
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CastShadows` | `var CastShadows<public>:logic = external {}` | Whether the light should cast any shadows. |
| `ColorFilter` | `var ColorFilter<public>:color = external {}` | Set the filter color of the light. This acts as a colored filter in front of the light source. Note that this can change the light's effective intensity. In nor |
| `SpecularScale` | `var SpecularScale<public>:float = external {}` | Multiplier on specular highlights. Can be used to artistically remove highlights mimicking polarizing filters or photo touch up. Any value besides 1.0 is not ph |
| `DiffuseScale` | `var DiffuseScale<public>:float = external {}` | Multiplier on diffuse lighting. Any value besides 1.0 is not physical. 0.0 means no diffuse contribution from this light. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables rendering of this light. |
| [Disable](Disable.md) | Disables rendering of this light. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it's disabled. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。
