# masculine_medium_outfit_template

> 要約: 男性型の中くらいの体型のプレハブ。この体型でコスチュームを作るには、エディタでこれを基にしたプレハブを作り、元からあるメッシュのcomponent（仮の立方体）を外して、自分のメッシュを持つメッシュのcomponentを追加し、Verseでfort_outfit_cosmeticを継承して、StylesでDefaultCosmeticStyleをそのプレハブに対応付ける。entityは各型のcomponentを1つしか持てないので、新しいメッシュのcomponentを追加する前に仮の物を外す必要がある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The prefab for the masculine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
masculine_medium_outfit_template<public> := class<concrete>(fort_outfit_cosmetic_prefab):
    DescriptionComponent<override>:description_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DescriptionComponent` | `DescriptionComponent<override>:description_component = external {}` |  |
