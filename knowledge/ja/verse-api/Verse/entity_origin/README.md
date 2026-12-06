# entity_origin

> 要約: `transform_component` に代わりの原点としてエンティティを与えるクラス（`origin` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# class to provide alternative origin to the 'transform_component' as an entity
entity_origin<native><public> := class<final>(origin):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Entity` `@editable` | `Entity<native><public>:entity` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) |  |
