# camera_mode_blend

> 要約: カメラが切り替わるときのブレンドのしかたを表す、基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[camera_transition](../camera_transition/README.md)の`Blend`には、このクラスを継承した5種類のどれかを入れます。選び方の表も、そのページにあります。`camera_mode_blend{}`は基底クラスなので使わず、`camera_mode_blend_linear{}`のように種類を選んで書きます。

## 使い方
```verse
camera_transition{Blend := camera_mode_blend_smootherstep{}, Duration := 1.0}
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Configurable blend between two camera modes.
camera_mode_blend<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [camera_transition](../camera_transition/README.md)
- [camera_component](../camera_component/README.md)
