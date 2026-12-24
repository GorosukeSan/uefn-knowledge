# timeline_element_span.End

> 要約: `Begin` が呼ばれたこの要素が、それ以上更新されなくなるときに呼ばれる。Update によって時刻がこの span を出た場合や、timeline 自体が終了した場合に起こる。明確な範囲を指定した `(timeline:)Update` の呼び出しでこの span が終了する場合、`Range` には指定された値が入り、それ以外では未設定になる。`Reason` は要素が終了する任意の理由で、中断や途中の打ち切りも含まれる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Called when this element will no longer update having previously had `Begin` called.This may happen if an Update occurs that causes the time to leave this span, or if the timeline itself is ended.If this span is being ended by way of a call to `(timeline:)Update` with a well defined range, `Range` specifies what was supplied, otherwise it is unset.`Reason` specifies an optional reason for the element being ended, which includes being interrupted or terminated prematurely.
End<native><native_callable><public>(Reason:?timeline_finish_reason):void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
