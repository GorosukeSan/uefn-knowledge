# camera_component.GetExitTransition

> 要約: このカメラから DestinationCamera へ切り替わるときの遷移を返す（既定は失敗し、行き先の GetEnterTransition が使われる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `perspective / orthographic の既定の GetExitTransition` → `persp->ortho=fail ortho->persp=fail`
