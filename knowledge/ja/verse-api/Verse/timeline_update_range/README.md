# timeline_update_range
> 要約: [timeline](../timeline/README.md)を「どこからどこまで進めるか」を表す組です。`Update`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
`PreviousTime`に前回の時刻、`CurrentTime`にいまの時刻を入れます。前回の`CurrentTime`を次の`PreviousTime`にしていくと、点の抜けや二重の呼び出しが起きません。`CurrentTime`の方を小さくすれば、ロールバックになります。

[timeline_element_span](../timeline_element_span/README.md)の`Update`にも同じ型が届きます。こちらは、その区間の中で進んだ分だけに切り取られた範囲です。

## 動きと注意点
無限大は使えます。どちらかがNaNだと範囲として無効になり、新しい要素は動かず、始まっていた区間は終わります。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PreviousTime` | `float` | 進む前の時刻。 |
| `CurrentTime` | `float` | 進んだ後の時刻。 |

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
