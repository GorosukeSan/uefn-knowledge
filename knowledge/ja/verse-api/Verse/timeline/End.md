# timeline.End

> 要約: End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
# End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
End<native><final><public>(Reason:?timeline_finish_reason):void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
（未検証）
