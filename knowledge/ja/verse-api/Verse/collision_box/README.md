# collision_box

> 要約: 軸に沿った箱の体積（Extents は中心からの半分の大きさ）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Extents` | `var Extents<public>:(/Verse.org/SpatialMath:)vector3` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `B（中心 F+50、幅 100）の端から F+150 に Extents.Forward 60 / 40 の箱（半分の大きさか全体か）` → `e60=hits=8 hitOther=true withSourceComponent=0 e40=hits=3 hitOther=false withSourceComponent=0`
