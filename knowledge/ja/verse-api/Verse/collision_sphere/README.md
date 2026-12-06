# collision_sphere

> 要約: 球の体積（Radius）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the sphere |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `collision_sphere{} の既定 Radius と、cube の 1000 上で半径 1000 / 10 の球の重なり` → `defaultRadius=50.000000 r1000=hits=11 hitOther=true withSourceComponent=0 r10=hits=0 hitOther=false withSourceComponent=0`
