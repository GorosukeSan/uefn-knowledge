# timeline_element_span
> 要約: [timeline](../timeline/README.md)の上の区間です。入ったときに`Begin`、間は`Update`、出たときに`End`が呼ばれます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
「2秒から5秒の間だけ盾を出す」のように、始めたら必ず片付けたい処理に使います。始まりと終わりを1つのクラスに書けるので、片付け忘れを防げます。

## 使い方
区間の間だけentityを光らせるような処理の形です。ここでは、区間のどこまで進んだかを0から1で出します。長さで割るので、作るときに`EndTime`も渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

fade_span := class(timeline_element_span):

    Begin<override>():?timeline_update_interrupt =
        Print("Fade start")
        false

    Update<override>(Range:timeline_update_range):?timeline_update_interrupt =
        Rate := (Range.CurrentTime - BeginTime) / (EndTime - BeginTime)
        Print("Fade {Rate}")
        false

    End<override>(Reason:?timeline_finish_reason):void =
        Print("Fade end")
```

## 動きと注意点
`End`の`Reason`は、時間が過ぎて終わったのか、`timeline`の`End`で打ち切られたのかを見分ける手がかりです。打ち切るときに渡した[timeline_finish_reason](../timeline_finish_reason/README.md)が入ります。

区間は`Update`の呼び出しをまたいで続きます。1回の`Update`で区間を通り過ぎても、`Begin`、`Update`、`End`は1回ずつ順に呼ばれます。

始まりは0、終わりは無限大が初期値です。始まりが終わりより後ろの区間や、長さが0の区間は、エラーにならないまま一度も呼ばれません（v44.10）。瞬間の処理は[timeline_element_point](../timeline_element_point/README.md)にします。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginTime` | `float` | 始まりの時刻。最初は0。 |
| `EndTime` | `float` | 終わりの時刻。最初は無限大。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetRange` | 始まりと終わりを変える。 |
| `Begin` | 区間に入ったときに呼ばれる。 |
| `Update` | 区間の中を進む間に、進んだ範囲を渡して呼ばれる。 |
| `End` | 区間を出たときか、打ち切られたときに呼ばれる。 |

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_finish_reason](../timeline_finish_reason/README.md)
