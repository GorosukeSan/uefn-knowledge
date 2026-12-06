# navigation_point

> 要約: A place where a path segment starts or ends.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# A place where a path segment starts or ends.
navigation_point<public> := class<unique><castable><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3` | The point's world position, in centimeters. |

## 実機での挙動
（未検証）
