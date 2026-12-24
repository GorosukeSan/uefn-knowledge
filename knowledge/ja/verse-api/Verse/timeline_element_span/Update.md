# timeline_element_span.Update

> 要約: この span の範囲に重なる範囲で timeline が更新されたときに呼ばれる。任意の中断理由を返し、設定されている場合は現在の更新ループを途中で打ち切る。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Called when the timeline is updated with a range that overlaps this span's range.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
Update<native><native_callable><public>(Range:timeline_update_range):?timeline_update_interrupt
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
