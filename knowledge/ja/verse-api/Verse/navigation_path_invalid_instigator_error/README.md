# navigation_path_invalid_instigator_error

> 要約: `Instigator` is gone or not in the scene.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# `Instigator` is gone or not in the scene.
navigation_path_invalid_instigator_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: キャラクターでない entity（作っただけでシーンに入れていない）を `Instigator` にしても、この型ではなく `start_non_navigable` が返った。この型は実機では出ていない。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_invalid_instigator_error[E]) then true else false
```
