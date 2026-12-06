# map_layer

> 要約: A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
map_layer<native><public>(member_info:subtype(has_map_member_info)) := class<final><unique>(enableable):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Group` | `Group<public>:agent_group_interface(member_info)` | Who sees this map. |
| `View` | `var View<public>:map_source = external {}` | The image and the area it covers. Every layer supplies one. Setting a view with a `NaN`, `Inf` or `-Inf` center component, or with a width that is `NaN`, `Inf`, |
| `Appearance` | `var Appearance<public>:map_appearance = external {}` | Appearance for the whole group. Setting an appearance with a `NaN`, `Inf` or `-Inf` opacity, walking opacity or zoom factor, or with a zoom factor that is zero |
| `Priority` | `var Priority<public>:float = external {}` | Highest priority wins. Between equal priorities the source that most recently became active for the agent wins: registered, enabled or holding the agent later. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [UI_Map_map_layer_Variance](UI_Map_map_layer_Variance.md) |  |
| [Enable](Enable.md) | Allows this layer to apply. |
| [Disable](Disable.md) | Stops this layer applying without unregistering it. |
| [IsEnabled](IsEnabled.md) | Succeeds if this layer is enabled. Fails if it is disabled. |
| [IsActiveFor](IsActiveFor.md) | Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does. |

## 実機での挙動
（未検証）
