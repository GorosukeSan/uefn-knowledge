# cancelable

> 要約: Cancel で以後の処理を止める interface（Subscribe の戻り値など）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
cancelable<native><public> := interface:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Cancel](Cancel.md) | Prevents any current or future work from completing. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Subscribe の cancelable を 2 回 Cancel してから Signal` → `doubleCancel count=0`
