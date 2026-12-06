# fort_outfit_cosmetic

> 要約: A Fortnite outfit. A fort_cosmetic_loadout_component dresses the Fortnite character linked to its entity in it. To make one, subclass it and map DefaultCosmeticStyle in Styles to a prefab made in the editor based on a body type template such as masculine_medium_outfit_template. The template the prefab is based on sets the body type.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A Fortnite outfit. A fort_cosmetic_loadout_component dresses the Fortnite character linked to its entity in it. To make one, subclass it and map DefaultCosmeticStyle in Styles to a prefab made in the editor based on a body type template such as masculine_medium_outfit_template. The template the prefab is based on sets the body type.
fort_outfit_cosmetic<native><public> := class<abstract>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
（未検証）
