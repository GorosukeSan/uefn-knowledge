# navigation_path_start_non_navigable_error

> 要約: There is currently no navigable point at the start.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the start.
navigation_path_start_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: プレイヤーの entity を `Instigator` に、足元から前へ 400cm の経路を求めると、この型（`error=start_non_navigable`）。そのレベルにはナビメッシュが無い。
- UEFN 実機の記録: `Instigator` がキャラクターでない entity のときも、出発点が 50m 上の空中のときも、1km 先（床の外）のときも、この型。実機で出たのは、このエラーだけ。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_start_non_navigable_error[E]) then true else false
```
