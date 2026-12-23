# cosmetic

> 要約: cosmetic
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
cosmetic<native><public> := class<abstract><unique><castable>:
    @available {MinUploadedAtFNVersion := 4400}
    @editable
    # The prefab that presents this cosmetic in each style. The DefaultCosmeticStyle prefab's description_component and icon_component are the cosmetic's display data.
    Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}

    # Display name, read from the default style's prefab.
    GetName<native><public>()<reads>:message

    # Full description, read from the default style's prefab.
    GetDescription<native><public>()<reads>:message

    # Short description, read from the default style's prefab.
    GetShortDescription<native><public>()<reads>:message

    # Icon, if the default style's prefab has one.
    GetIcon<native><public>()<reads>:?texture
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Styles` `@editable` | `Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}` | The prefab that presents this cosmetic in each style. The DefaultCosmeticStyle prefab's description_component and icon_component are the cosmetic's display data |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetName](GetName.md) | Display name, read from the default style's prefab. |
| [GetDescription](GetDescription.md) | Full description, read from the default style's prefab. |
| [GetShortDescription](GetShortDescription.md) | Short description, read from the default style's prefab. |
| [GetIcon](GetIcon.md) | Icon, if the default style's prefab has one. |

## 実機での挙動
（未検証）
