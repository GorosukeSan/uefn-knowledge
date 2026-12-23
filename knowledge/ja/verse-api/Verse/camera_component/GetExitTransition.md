# camera_component.GetExitTransition

> 要約: このカメラから DestinationCamera へ切り替わるときの遷移を返す（既定は失敗し、行き先の GetEnterTransition が使われる）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the outgoing `camera_component` will always take precedence over the `GetEnterTransition` of the incoming `camera_component`.
# Fails if this camera does not provide an exit transition, in which case the transition returned by `GetEnterTransition` of the incoming `camera_component` is used.
# The default implementation always fails, which is expected to be the most typical use case. Override this function to successfully return a `camera_transition` if you want to explicitly control how this camera transitions out to another.
GetExitTransition<native_callable><public>(DestinationCamera:camera_component)<transacts><decides>:camera_transition = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 挙動のまとめ
- 既定の実装は常に失敗する（確認済み（v44.00 実機）: perspective→orthographic・orthographic→perspective、physical→perspective・director→perspective・自分自身）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `perspective / orthographic の既定の GetExitTransition` → `persp->ortho=fail ortho->persp=fail`
- 片側だけ確認（v44.00 実機）: `physical・director・自分自身への GetExitTransition` → `phys->persp=fail director->persp=fail persp->self=fail`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getexittransition_example := class(perspective_camera_component):
    # このカメラから出るときは瞬時に切り替える
    GetExitTransition<override>(DestinationCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_pop{}, Duration := 0.0}
```
