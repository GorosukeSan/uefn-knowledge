# rarity

> 要約: レア度の基底クラス（Color を持つ）。子クラスほど高いレア度。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` `@editable` | `Color<native><public>:color = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `rarity{} と common_rarity{} の Color` → `rarity=(R=0.215864,G=0.215845,B=0.215845) common=(R=0.215864,G=0.215845,B=0.215845)`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Colors }

# 段階の番号（基底は 0）
Tier(R:rarity):int =
    if (legendary_rarity[R]) then 5
    else if (epic_rarity[R]) then 4
    else if (rare_rarity[R]) then 3
    else if (uncommon_rarity[R]) then 2
    else if (common_rarity[R]) then 1
    else 0
```
