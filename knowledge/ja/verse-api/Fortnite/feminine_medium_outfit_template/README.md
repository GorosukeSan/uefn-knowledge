# feminine_medium_outfit_template

> 要約: 女性型 medium の体型の prefab。この体型で outfit を作るには、エディタでこれを基にした prefab を作り、既存の mesh component（仮置きのキューブ）を削除して、自分のメッシュを設定した mesh component を追加する。その後、Verse で fort_outfit_cosmetic を継承し、Styles で DefaultCosmeticStyle をその prefab に対応付ける。entity は各型の component を 1 つしか持てないため、新しい mesh component を追加する前に仮置きを削除する必要がある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The prefab for the feminine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
feminine_medium_outfit_template<public> := class<concrete>(fort_outfit_cosmetic_prefab):
    DescriptionComponent<override>:description_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DescriptionComponent` | `DescriptionComponent<override>:description_component = external {}` |  |
