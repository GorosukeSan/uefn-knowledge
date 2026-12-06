# has_quest_presentation.SetShowNotification

> 要約: `ShowNotification` を設定し、クエスト UI のこのクエストを更新する。値が変わらない場合は何もしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetShowNotification<final><native_callable><public>(InShowNotification:logic)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
