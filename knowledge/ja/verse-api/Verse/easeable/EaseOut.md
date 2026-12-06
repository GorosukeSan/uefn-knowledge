# easeable.EaseOut

> 要約: イーズアウトを開始する。すでにイーズアウト中、または完全にイーズアウトし終えているときに再度呼んでも何も起きない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Trigger an ease-out.
# Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
(/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

# Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
# Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
(/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
