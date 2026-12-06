# collision_capsule

> 要約: Up 軸に沿ったカプセルの体積（Radius と Length）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the capsule |
| `Length` | `var Length<public>:float = external {}` | The length of the capsule's cylindrical section (distance between the two end cap centers) |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `collision_capsule{} の既定値と、B の 200 上に Length 400 / 100 のカプセル` → `default=(R=50.000000,L=100.000000) tall=hits=15 hitOther=true withSourceComponent=0 short=hits=0 hitOther=false withSourceComponent=0`
