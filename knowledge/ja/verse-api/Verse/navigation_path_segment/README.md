# navigation_path_segment

> 要約: One segment of a path, from `Start` to `End`.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# One segment of a path, from `Start` to `End`.
navigation_path_segment<public> := class<unique><castable><epic_internal>:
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
