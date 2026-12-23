# origin

> 要約: エンティティの代わりの原点（既定では親）を提供するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
origin<native><public> := interface<epic_internal>:
    GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) |  |

## 仕様
- UEFN 実機の記録: `origin` として持った `entity_origin` の `GetTransform()` は、対象を動かす前 `(1, 2, 3)`、動かした後 `(5, 6, 7)`。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin の高さ
Height(O:origin)<transacts>:float =
    O.GetTransform().Translation.Up
```
