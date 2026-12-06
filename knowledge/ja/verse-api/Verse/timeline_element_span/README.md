# timeline_element_span

> 要約: 一定の時間範囲にわたるタイムライン要素の抽象クラス。Begin・Update・End がこの順に呼ばれる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that spans a range of time.Begin/Update/End will be called in that order for each element. For any given update of its owning timeline, span events are called with the following semantics:    - End is called on any elements that have ended this update    - For each element existing at the current range, Begin is called (if necessary), then UpdateZero-duration spans will never have Begin/Update/End called on them.Therefore, spans are guaranteed to have at least one Update call in-between a Begin and End call
timeline_element_span<native><public> := class<abstract>(timeline_element):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginTime` `@editable` | `var<private> BeginTime<native><public>:float = external {}` | The time this span begins. Defaults to 0.0.Must be <> NaN and <= EndTime in order for it to be updated or queriedMay be +/- Inf |
| `EndTime` `@editable` | `var<private> EndTime<native><public>:float = external {}` | The time this span ends. Defaults to Inf.Must be <> NaN and >= BeginTime in order for it to be updated or queriedMay be +/- Inf. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetRange](SetRange.md) | Called to modify the timeline's range by assigning its begin and end times. |
