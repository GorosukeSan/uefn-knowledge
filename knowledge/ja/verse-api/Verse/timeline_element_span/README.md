# timeline_element_span

> 要約: 一定の時間範囲にわたるタイムライン要素の抽象クラス。Begin・Update・End がこの順に呼ばれる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that spans a range of time.Begin/Update/End will be called in that order for each element. For any given update of its owning timeline, span events are called with the following semantics:    - End is called on any elements that have ended this update    - For each element existing at the current range, Begin is called (if necessary), then UpdateZero-duration spans will never have Begin/Update/End called on them.Therefore, spans are guaranteed to have at least one Update call in-between a Begin and End call
timeline_element_span<native><public> := class<abstract>(timeline_element):
    @editable
    @editable {}
    # The time this span begins. Defaults to 0.0.Must be <> NaN and <= EndTime in order for it to be updated or queriedMay be +/- Inf
    var<private> BeginTime<native><public>:float = external {}

    @editable
    @editable {}
    # The time this span ends. Defaults to Inf.Must be <> NaN and >= BeginTime in order for it to be updated or queriedMay be +/- Inf.
    var<private> EndTime<native><public>:float = external {}

    # Called to modify the timeline's range by assigning its begin and end times.
    SetRange<native><public>(NewBeginTime:float, NewEndTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interrupt reason that prematurely terminates the current update when set.
    Begin<native><native_callable><public>():?timeline_update_interrupt

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this span's range.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>(Range:timeline_update_range):?timeline_update_interrupt

    @available {MinUploadedAtFNVersion := 4410}
    # Called when this element will no longer update having previously had `Begin` called.This may happen if an Update occurs that causes the time to leave this span, or if the timeline itself is ended.If this span is being ended by way of a call to `(timeline:)Update` with a well defined range, `Range` specifies what was supplied, otherwise it is unset.`Reason` specifies an optional reason for the element being ended, which includes being interrupted or terminated prematurely.
    End<native><native_callable><public>(Reason:?timeline_finish_reason):void
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginTime` `@editable` | `var<private> BeginTime<native><public>:float = external {}` | この span が始まる時刻。デフォルトは 0.0。更新やクエリの対象になるには、NaN でなく EndTime 以下である必要がある。+/- Inf でもよい。 |
| `EndTime` `@editable` | `var<private> EndTime<native><public>:float = external {}` | この span が終わる時刻。デフォルトは Inf。更新やクエリの対象になるには、NaN でなく BeginTime 以上である必要がある。+/- Inf でもよい。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetRange](SetRange.md) | 区間の BeginTime と EndTime をまとめて設定する。 |
| [Begin](Begin.md) | `Range` で指定される timeline の更新範囲が、この要素の span に最初に入ったときに呼ばれる。任意の中断理由を返し、設定されている場合は現在の更新を途中で打ち切る。 |
| [Update](Update.md) | この span の範囲に重なる範囲で timeline が更新されたときに呼ばれる。任意の中断理由を返し、設定されている場合は現在の更新ループを途中で打ち切る。 |
| [End](End.md) | `Begin` が呼ばれたこの要素が、それ以上更新されなくなるときに呼ばれる。Update によって時刻がこの span を出た場合や、timeline 自体が終了した場合に起こる。明確な範囲を指定した `(timeline:)Update` の呼び出しでこの span が終了する場合、`Range` には指定された値が入り、それ以外では未設定になる。`Reason` は要素が終了する任意の理由で、中断や途中の打ち切りも含まれる。 |

## 仕様
- UEFN 実機の記録: 既定値は `(0, Inf)`。`SetRange(1, 3)` → `(1, 3)`、`SetRange(5, 2)`（逆順）→ そのまま `(5, 2)`。逆順は拒否されない。
- UEFN 実機の記録: 初期化（`BeginTime := 5, EndTime := 2` と `7, -3`）でも逆順・負の値が入る。
- UEFN 実機の記録: 同じ値 `(3, 3)`、負の逆順 `(-3, -5)`、`(Inf, -Inf)` もそのまま入る。別の派生クラスでも同じ。

## 例
```verse
using { /Verse.org/Timeline }

Length(S:timeline_element_span):float =
    S.EndTime - S.BeginTime
```
