# Devices（モジュール直下の関数・値）

> 要約: `Devices` モジュール。エディターで指定する `creative_prop_asset` 変数の既定値 `DefaultCreativePropAsset` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultCreativePropAsset` | `DefaultCreativePropAsset<public>:creative_prop_asset = external {}` | A default asset to be used when creating an editor-specified `creative_prop_asset` variable. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SpawnProp](SpawnProp.md) | Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The rela |
| [GetCreativeObjectsWithTag](GetCreativeObjectsWithTag.md) | DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing all creative objects which have been |
| [GetCreativeObjectsWithTags](GetCreativeObjectsWithTags.md) | DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing creative objects which have tag(s) ma |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |
