# creative_object_interface

> 要約: クリエイティブオブジェクトの共通インターフェース。`positional` と `has_tags` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
creative_object_interface<native><public> := interface<epic_internal>(positional, @available {MinUploadedAtFNVersion := 4300} has_tags):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTags](GetTags.md)（拡張） | `CreativeObject` のタグを調べられる `tag_view` を返す。 |
| `GetPlayspace`（拡張） | `CreativeObject` が属する `fort_playspace` を返す。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
