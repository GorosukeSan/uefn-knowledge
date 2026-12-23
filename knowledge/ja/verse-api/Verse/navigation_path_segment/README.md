# navigation_path_segment

> 要約: One segment of a path, from `Start` to `End`.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# One segment of a path, from `Start` to `End`.
navigation_path_segment<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment starts.
    Start<public>:navigation_point

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment ends.
    End<public>:navigation_point
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Start` | `Start<public>:navigation_point` | Where this segment starts. |
| `End` | `End<public>:navigation_point` | Where this segment ends. |

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: 出発と行き先が同じ点のとき、`segs=1` で、始点と終点は同じ座標（`L=-3.28, U=102.85, F=-245.80`）。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Length(S:navigation_path_segment):float =
    Distance(S.Start.Position, S.End.Position)
```
