# creative_object_interface

> 要約: クリエイティブオブジェクトの共通インターフェース。`positional` と `has_tags` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
creative_object_interface<native><public> := interface<epic_internal>(positional, @available {MinUploadedAtFNVersion := 4300} has_tags):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTags](GetTags.md)（拡張） | Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`. |
| [GetPlayspace](GetPlayspace.md)（拡張） | Returns the `fort_playspace` that `CreativeObject` belongs to. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
