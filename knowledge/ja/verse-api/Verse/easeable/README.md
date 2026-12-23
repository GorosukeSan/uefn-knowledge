# easeable

> 要約: イージング挙動を起動するためのインターフェース（`cancelable` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Interface used to trigger easing behaviors
easeable<public> := interface<epic_internal>(cancelable):
    # Trigger an ease-out.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

    # Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [EaseOut](EaseOut.md) | Trigger an ease-out. Triggering an ease-out again when already easing-out, or when fully eased-out has no effect |

## 注意点
- 実験的（`@experimental`）な機能。`<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }

Fade(R:play_skeletal_animation_result):void =
    R.Easeable.EaseOut()
```
