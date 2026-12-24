# timeline

> 要約: timeline は、特定の時刻や時間範囲に対応する要素を 1 次元に並べたもので、要素は与えられた更新範囲や経過時間に応じた更新の挙動を定義する。`timeline` は範囲を明示しないと更新できず、「現在」時刻などの状態を持たないため、組み合わせて使える。再生に対応した timeline の実装は `playable_timeline` を参照。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# A timeline is a 1-dimensional arrangement of elements that pertain to specific times or ranges of time that define update behaviorbased on a given update range or delta-time. `timeline` can only be updated with an explicit range and has no discernable 'current'time or other state, allowing them to be composed together.See `playable_timeline` for a timeline implementation that supports playback.
timeline<native><public> := class:
    # Specifies the order of the first element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> FirstElementOrder<native><public>:rational = external {}

    # Specifies the order of the last element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> LastElementOrder<native><public>:rational = external {}

    # Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
    AddElement<native><final><public>(Element:timeline_element)<transacts><decides>:cancelable

    # Retrieve all the elements on this timeline
    GetElements<native><final><public>()<reads>:[]timeline_element

    # Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
    Update<native><final><public>(Range:timeline_update_range)<transacts>:result(void, ?timeline_update_interrupt)

    # End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
    End<native><final><public>(Reason:?timeline_finish_reason):void
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FirstElementOrder` | `var<private> FirstElementOrder<native><public>:rational = external {}` | この timeline で更新されうる最初の要素の order。timeline が空なら 0。 |
| `LastElementOrder` | `var<private> LastElementOrder<native><public>:rational = external {}` | この timeline で更新されうる最後の要素の order。timeline が空なら 0。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddElement](AddElement.md) | この timeline に timeline 要素を追加する。 |
| [GetElements](GetElements.md) | この timeline のすべての要素を取得する。 |
| [Update](Update.md) | 指定した範囲のすべての要素と、前回の更新範囲には重なっていたが新しい範囲には重ならない要素（あれば）の終了イベントを処理して、この timeline を更新する。指定した範囲は、`timeline_element_point` や `timeline_element_span` の Begin/End の時刻で分割され、分割した区間ごとに timeline 全体の更新が行われる。イベントは `Range.BeginTime` から `Range.EndTime` へ時系列順に発生する。再帰・再入に対応しており挙動も定義されている。外側の呼び出しはただちに中断されてエラー結果を返すため、timeline 要素は別の時刻へ「ジャンプ」して現在の更新サイクルを中断させられる。 |
| [End](End.md) | `Begin` が呼ばれてまだ終了していないすべての `timeline_element_span` の End を呼んで、この timeline を終了する。終了した理由を任意で指定できる。 |
