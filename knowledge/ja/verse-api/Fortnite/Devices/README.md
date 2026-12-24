# Devices（モジュール直下の関数・値）

> 要約: `Devices` モジュール。エディターで指定する `creative_prop_asset` 変数の既定値 `DefaultCreativePropAsset` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultCreativePropAsset` | `DefaultCreativePropAsset<public>:creative_prop_asset = external {}` | エディタで指定する `creative_prop_asset` 変数を作るときに使う既定の asset。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SpawnProp](SpawnProp.md) | `creative_prop_asset` から `creative_prop` を指定した位置・回転（cm単位）にスポーンする。アセットの相対スケールが適用される。`creative_prop` の可否と `spawn_prop_result` のタプルを返す。 |
| [GetCreativeObjectsWithTag](GetCreativeObjectsWithTag.md) | 指定した `Tag` が付いた全クリエイティブオブジェクトの配列を返す。 |
| [GetCreativeObjectsWithTags](GetCreativeObjectsWithTags.md) | `SearchCriteria` に一致するタグを持つクリエイティブオブジェクトの配列を返す。 |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) | `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。シーンにない `entity` で呼ぶと何も見つからない。 |
