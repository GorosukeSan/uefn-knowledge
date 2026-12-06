# subscribable.Subscribe

> 要約: コールバック関数を登録し、解除用の cancelable を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Registers `Callback` to be invoked on matching calls to `signable.Signal`.
# Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Subscribe して Signal ×2 → Cancel → Signal` → `calls=2`
