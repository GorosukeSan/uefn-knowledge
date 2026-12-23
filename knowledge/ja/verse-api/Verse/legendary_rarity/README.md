# legendary_rarity

> 要約: レジェンダリー（epic_rarity の子）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
legendary_rarity<public> := class<allocates>(epic_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `legendary_rarity の Color、epic_rarity へのキャスト、2 つ作って = で比べる` → `color=(R=0.583742,G=0.395766,B=0.059477) isEpic=true unique=different`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# legendary_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := legendary_rarity{}}

# legendary_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:legendary_rarity =
    legendary_rarity[R]
```
