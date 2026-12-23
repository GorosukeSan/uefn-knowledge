# timeline_update_range

> 要約: Structure used to represent a playback range within a timeline, encoding both the range and direction as two floatsNote that PreviousTime will be >= CurrentTime when playing in reverse.+/- Inf are valid values.The presence of any NaN is considered invalid. Such ranges will yield no new updates, and will `End` any spans that have been Begun.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Structure used to represent a playback range within a timeline, encoding both the range and direction as two floatsNote that PreviousTime will be >= CurrentTime when playing in reverse.+/- Inf are valid values.The presence of any NaN is considered invalid. Such ranges will yield no new updates, and will `End` any spans that have been Begun.
timeline_update_range<native><public> := struct<computes>:
    # The start of the range. Note this can be >= EndTime when playing in reverse
    PreviousTime<native><public>:float

    # The current time. Note this can be <= EndTime when playing in reverse
    CurrentTime<native><public>:float
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PreviousTime` | `PreviousTime<native><public>:float` | The start of the range. Note this can be >= EndTime when playing in reverse |
| `CurrentTime` | `CurrentTime<native><public>:float` | The current time. Note this can be <= EndTime when playing in reverse |

## 実機での挙動
（未検証）
