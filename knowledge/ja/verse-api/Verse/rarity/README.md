# rarity
> 要約: レアリティの値の元になる型です。5段階のレアリティは、すべてこの型の仲間です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 5段階の並び
`common_rarity` → `uncommon_rarity` → `rare_rarity` → `epic_rarity` → `legendary_rarity`の順に、右の型が左の型を継承しています。そのため、`rare_rarity[Rank]`は、レアだけでなくエピックやレジェンダリーでも成功します。「ちょうどレア」を調べるなら、`not epic_rarity[Rank]`も条件に足します。

それぞれが`Color`を持っているので、アイテムの枠の色にそのまま使えます。`rarity{}`と`common_rarity{}`の色は、同じ灰色です（v44.00）。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/SceneGraph }

# アイテムの枠を、レアリティの色で作る
MakeFrame(Rank:rarity):color_block =
    color_block:
        DefaultColor := Rank.Color
        DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
```

`<unique>`が付いた型なので、`epic_rarity{}`を2回作って`=`で比べても一致しません。段階はキャストで調べます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Rarity may be used by gameplay and presentation systems to classify and rank things.
rarity<native><public> := class<castable><concrete><unique><allocates>:
    @editable
    Color<native><public>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | その段階を表す色。 |

## 関連
- [rarity_component（entityに付ける）](../rarity_component/README.md)
