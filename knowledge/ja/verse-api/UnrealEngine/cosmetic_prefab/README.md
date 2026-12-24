# cosmetic_prefab

> 要約: 見た目のアイテムの中身になるprefabです。名前、説明、アイコンのcomponentがまとまっています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 使い方
Fortniteのアウトフィットを作るときは、これを直接ではなく、体型ごとの土台（[masculine_medium_outfit_template](../../Fortnite/masculine_medium_outfit_template/README.md)など）を元にします。

この型が出てくるのは、`cosmetic`の`Styles`にprefabのクラスを入れるときです。渡すのは`my_prefab{}`のような値ではなく、`my_prefab`というクラスの名前です。

## 動きと注意点
着せ替え画面に出る名前と絵は、このprefabの`DescriptionComponent`と`IconComponent`に入れた物です。土台から作っただけだと、土台の名前がそのまま出ます。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CosmeticComponent` | `cosmetic_component` | 見た目のアイテムであることを示すcomponent |
| `IconComponent` | `icon_component` | アイコン |
| `DescriptionComponent` | `description_component` | 名前と説明 |

## 関連
- [cosmetic](../cosmetic/README.md)
- [icon_component](../../Verse/icon_component/README.md)
- [description_component](../../Verse/description_component/README.md)
