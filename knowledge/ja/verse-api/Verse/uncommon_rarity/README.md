# uncommon_rarity

> 要約: アンコモン（common_rarity の子）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
uncommon_rarity<public> := class<allocates>(common_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `uncommon_rarity の Color と common_rarity へのキャスト` → `color=(R=0.082672,G=0.175590,B=0.024076) isCommon=true kind=uncommon`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# uncommon_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := uncommon_rarity{}}

# uncommon_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:uncommon_rarity =
    uncommon_rarity[R]
```
