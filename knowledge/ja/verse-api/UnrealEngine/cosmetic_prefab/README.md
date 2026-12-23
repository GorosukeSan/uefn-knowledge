# cosmetic_prefab

> 要約: The entity prefab for a cosmetic. Its icon_component and description_component provide the cosmetic's icon, name and descriptions.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a cosmetic. Its icon_component and description_component provide the cosmetic's icon, name and descriptions.
cosmetic_prefab<native><public> := class<concrete>(entity):
    # Marks the entity as a cosmetic.
    CosmeticComponent<native><public>:cosmetic_component = external {}

    # Provides the icon representing this cosmetic.
    IconComponent<native><public>:icon_component = external {}

    # Provides the name and descriptions of this cosmetic.
    DescriptionComponent<native><public>:description_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CosmeticComponent` | `CosmeticComponent<native><public>:cosmetic_component = external {}` | Marks the entity as a cosmetic. |
| `IconComponent` | `IconComponent<native><public>:icon_component = external {}` | Provides the icon representing this cosmetic. |
| `DescriptionComponent` | `DescriptionComponent<native><public>:description_component = external {}` | Provides the name and descriptions of this cosmetic. |

## 実機での挙動
（未検証）
