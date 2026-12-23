# skeletal_animation

> 要約: スケルトンを変更してメッシュをアニメーションさせるスケルタルアニメーション（`modifier(skeleton)` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# A modifier of skeletons, used to animate meshes using skeletal animation
skeletal_animation<native><public> := class<castable><epic_internal>(modifier(skeleton)):
    Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。`<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }

# 再生してイーズアウトの用意をする
Start(E:entity, A:skeletal_animation):void =
    if (R := E.PlaySkeletalAnimation[A]):
        R.Easeable.EaseOut()
```
