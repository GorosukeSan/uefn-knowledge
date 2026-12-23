# entity_origin

> 要約: `transform_component` に代わりの原点としてエンティティを与えるクラス（`origin` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# class to provide alternative origin to the 'transform_component' as an entity
entity_origin<native><public> := class<final>(origin):
    @editable
    Entity<native><public>:entity

    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Entity` `@editable` | `Entity<native><public>:entity` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) |  |

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Follow(A:entity, B:entity)<transacts>:void =
    A.SetOrigin(entity_origin{Entity := B})
```
