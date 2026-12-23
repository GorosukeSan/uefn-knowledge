# camera_component.GetEnterTransition

> 要約: SourceCamera からこのカメラへ切り替わるときの遷移を返す（既定は短い線形ブレンド）。失敗すると遷移なしで切り替わる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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

## 挙動のまとめ
- 既定の実装は失敗せず、`camera_transition{Blend := camera_mode_blend_linear, Duration := 0.2}` を返す（確認済み（v44.00 実機）: perspective / orthographic / physical / director のどの組み合わせでも同じ）。
- `SourceCamera` がシーンに入っていない（entity に付けただけ）カメラでも、どちら向きでも linear / 0.2 を返した（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `perspective / orthographic の既定の GetEnterTransition（自分自身も）` → `persp<-ortho=duration=0.200000 blend=linear ortho<-persp=duration=0.200000 blend=linear self=duration=0.200000 blend=linear`
- 片側だけ確認（v44.00 実機）: `physical・director を含む組み合わせの GetEnterTransition` → `persp<-phys=linear/0.200000 phys<-persp=linear/0.200000 director<-persp=linear/0.200000 persp<-director=linear/0.200000`
- 片側だけ確認（v44.00 実機）: `シーンに入れていないカメラとの GetEnterTransition（どちら向きも）` → `fromLoose=linear/0.200000 looseFrom=linear/0.200000`
- 片側だけ確認（v44.00 実機）: `設定を変えたカメラで GetEnterTransition を 2 回続けて` → `afterNearSet=linear/0.200000 twice=0.200000/0.200000`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentertransition_example := class(perspective_camera_component):
    # 切り替わるときの遷移を滑らかな 1 秒のブレンドにする
    GetEnterTransition<override>(SourceCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := 1.0}
```
