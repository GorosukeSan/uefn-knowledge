# epic_rarity

> 要約: エピック（rare_rarity の子）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
epic_rarity<public> := class<allocates>(rare_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `epic_rarity の Color と rare_rarity / legendary_rarity へのキャスト` → `color=(R=0.133192,G=0.040255,B=0.191768) isRare=true isLegendary=false`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# epic_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := epic_rarity{}}

# epic_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:epic_rarity =
    epic_rarity[R]
```
