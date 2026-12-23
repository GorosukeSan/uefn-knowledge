# navigation_path_error

> 要約: Why `FindPath` returned no path. Each subclass is one reason.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Why `FindPath` returned no path. Each subclass is one reason.
navigation_path_error<public> := class<abstract><computes><castable><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: ナビメッシュなしのレベルで出たのは `start_non_navigable` だけ。`invalid_instigator` と `destination_non_navigable` は実機では出ていない。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 失敗の理由を文字にする
Reason(E:navigation_path_error):string =
    if (navigation_path_start_non_navigable_error[E]):
        "start"
    else if (navigation_path_destination_non_navigable_error[E]):
        "destination"
    else if (navigation_path_invalid_instigator_error[E]):
        "instigator"
    else:
        "other"
```
