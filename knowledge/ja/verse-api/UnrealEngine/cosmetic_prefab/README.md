# cosmetic_prefab

> 要約: cosmetic 用の entity prefab。icon_component と description_component が、cosmetic のアイコン、名前、説明文を提供する。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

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
| `CosmeticComponent` | `CosmeticComponent<native><public>:cosmetic_component = external {}` | この entity が cosmetic であることを示す。 |
| `IconComponent` | `IconComponent<native><public>:icon_component = external {}` | この cosmetic を表すアイコンを提供する。 |
| `DescriptionComponent` | `DescriptionComponent<native><public>:description_component = external {}` | この cosmetic の名前と説明文を提供する。 |
