# rare_rarity

> 要約: レア（uncommon_rarity の子）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
rare_rarity<public> := class<allocates>(uncommon_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `rare_rarity の Color と uncommon_rarity へのキャスト` → `color=(R=0.177392,G=0.096786,B=0.870880) isUncommon=true`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# rare_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := rare_rarity{}}

# rare_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:rare_rarity =
    rare_rarity[R]
```
