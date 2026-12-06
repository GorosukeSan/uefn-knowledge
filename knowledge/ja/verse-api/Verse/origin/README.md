# origin

> 要約: エンティティの代わりの原点（既定では親）を提供するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
origin<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
