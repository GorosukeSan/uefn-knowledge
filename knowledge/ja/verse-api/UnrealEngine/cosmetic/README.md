# cosmetic

> 要約: cosmetic
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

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
| `Styles` `@editable` | `Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}` | この cosmetic を各スタイルで表示する prefab。DefaultCosmeticStyle の prefab が持つ description_component と icon_component が、cosmetic の表示データになる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetName](GetName.md) | 表示名。デフォルトスタイルの prefab から読み取る。 |
| [GetDescription](GetDescription.md) | 詳しい説明文。デフォルトスタイルの prefab から読み取る。 |
| [GetShortDescription](GetShortDescription.md) | 短い説明文。デフォルトスタイルの prefab から読み取る。 |
| [GetIcon](GetIcon.md) | アイコン。デフォルトスタイルの prefab が持っている場合に得られる。 |
