# SceneGraph.CloneCameraLens

> 要約: camera_lens の複製を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_lens. Useful for writing camera modifiers as it makes it easier to create a camera_lens that is a copy of another with some values modified.
CloneCameraLens<constructor><public>(CameraLens:camera_lens)<computes>:camera_lens = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `FocalLength 50・FStop 1.4・BladeCount 9 の lens を CloneCameraLens` → `clone: focal=50.000000 fstop=1.400000 squeeze=1.000000 blades=9`

## 仕様
- `<constructor>` の関数から委譲できる。委譲の前に書いたフィールドだけが違う複製になる（UEFN v43.00 実機: 焦点距離だけ 85 mm で、絞りなどは元の値）。
- 負の焦点距離（-10）、F 値 0、羽根 -1 の `camera_lens` も、作る時にも複製する時にも弾かれず、複製が同じ値になる（UEFN 実機）。複製は値の検査をしない。

## 例
```verse
using { /Verse.org/SceneGraph }
MakeTele<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0
    CloneCameraLens<constructor>(Src)
```
