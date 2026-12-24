# timeline_update_range

> 要約: timeline 内の再生範囲を表す構造体。範囲と向きの両方を 2 つの float で表す。逆再生では PreviousTime >= CurrentTime になる点に注意。+/- Inf は有効な値。NaN が 1 つでもあれば無効とみなす。そうした範囲では新しい更新は行われず、Begin 済みの span はすべて `End` される。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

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
| `PreviousTime` | `PreviousTime<native><public>:float` | 範囲の開始。逆再生では EndTime 以上になることがある点に注意。 |
| `CurrentTime` | `CurrentTime<native><public>:float` | 現在の時刻。逆再生では EndTime 以下になることがある点に注意。 |
