# play_skeletal_animation_result

> 要約: スケルタルアニメーション再生の結果を表す構造体。`Animation` と `Easeable` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
play_skeletal_animation_result<public> := struct<epic_internal>:
    # The skeletal_animation that was played
    Animation:skeletal_animation

    # An easeable interface used to control blending
    Easeable:easeable
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Animation` | `Animation:skeletal_animation` | The skeletal_animation that was played |
| `Easeable` | `Easeable:easeable` | An easeable interface used to control blending |

## 注意点
- 実験的（`@experimental`）な機能。`<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }

Play(E:entity, A:skeletal_animation)<transacts>:void =
    if (R := E.PlaySkeletalAnimation[A]):
        R.Easeable.EaseOut(easing_window{Duration := 1.0})
```
