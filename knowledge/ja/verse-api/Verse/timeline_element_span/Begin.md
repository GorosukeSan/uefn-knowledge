# timeline_element_span.Begin

> 要約: `Range` で指定される timeline の更新範囲が、この要素の span に最初に入ったときに呼ばれる。任意の中断理由を返し、設定されている場合は現在の更新を途中で打ち切る。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Called when the timeline's update range, specified by `Range` first enters this element's spanReturns an optional interrupt reason that prematurely terminates the current update when set.
Begin<native><native_callable><public>():?timeline_update_interrupt
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
