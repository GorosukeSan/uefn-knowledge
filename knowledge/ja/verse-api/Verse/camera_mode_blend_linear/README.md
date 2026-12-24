# camera_mode_blend_linear

> 要約: 二つのカメラの間を、始めから終わりまで同じ速さで動かすブレンドです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`camera_transition{}`の`Blend`を書かないと、これになります。0.2秒ほどの短い切り替えなら、このままで構いません。1秒くらいかけて見せる場合は、動き出しと止まるところが急に見えるので、`camera_mode_blend_smoothstep`のほうが向いています。

## 使い方
```verse
camera_transition{Blend := camera_mode_blend_linear{}, Duration := 0.2}
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Linear blend between camera modes.
camera_mode_blend_linear<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [camera_transition（選び方の表）](../camera_transition/README.md)
