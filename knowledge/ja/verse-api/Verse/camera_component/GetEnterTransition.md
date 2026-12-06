# camera_component.GetEnterTransition

> 要約: SourceCamera からこのカメラへ切り替わるときの遷移を返す（既定は短い線形ブレンド）。失敗すると遷移なしで切り替わる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails.
# Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend.
# The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
GetEnterTransition<native_callable><public>(SourceCamera:camera_component)<transacts><decides>:camera_transition = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `perspective / orthographic の既定の GetEnterTransition（自分自身も）` → `persp<-ortho=duration=0.200000 blend=linear ortho<-persp=duration=0.200000 blend=linear self=duration=0.200000 blend=linear`
