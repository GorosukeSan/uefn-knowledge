# creative_device_base

> 要約: `creative_device` の基底クラス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for creative_device.
creative_device_base<native><public> := class<abstract><epic_internal>(creative_object):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md)（拡張） | `tag_type` のタグを持つ全クリエイティブオブジェクトの `creative_object_interface` を `generator` で返す。既定構築されたオブジェクトで呼ぶと何も見つからない。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
