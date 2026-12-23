# navigation_path_destination_non_navigable_error

> 要約: There is currently no navigable point at the destination.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the destination.
navigation_path_destination_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: 行き先が 50m 上の空中のとき、実機で返ったのは `start_non_navigable`（出発側のエラー）。この型は実機では出ていない。
- 出発点に移動できる場所があり、行き先だけ無い、という条件で出るはず（digest の説明から。実機では未確認）。ナビメッシュの無いレベルでは、出発点の判定が先に落ちる。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_destination_non_navigable_error[E]) then true else false
```
