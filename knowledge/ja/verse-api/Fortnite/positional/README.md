# positional

> 要約: 位置情報を読み取れるようにするために、オブジェクトが実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by objects to allow reading position information.
positional<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the object. |
| [GetGlobalTransform](GetGlobalTransform.md) | Returns the transform of the object. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
