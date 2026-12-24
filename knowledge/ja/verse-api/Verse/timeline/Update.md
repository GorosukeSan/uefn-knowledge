# timeline.Update

> 要約: 指定した範囲のすべての要素と、前回の更新範囲には重なっていたが新しい範囲には重ならない要素（あれば）の終了イベントを処理して、この timeline を更新する。指定した範囲は、`timeline_element_point` や `timeline_element_span` の Begin/End の時刻で分割され、分割した区間ごとに timeline 全体の更新が行われる。イベントは `Range.BeginTime` から `Range.EndTime` へ時系列順に発生する。再帰・再入に対応しており挙動も定義されている。外側の呼び出しはただちに中断されてエラー結果を返すため、timeline 要素は別の時刻へ「ジャンプ」して現在の更新サイクルを中断させられる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
# Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
Update<native><final><public>(Range:timeline_update_range)<transacts>:result(void, ?timeline_update_interrupt)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
