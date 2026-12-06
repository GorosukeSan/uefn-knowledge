# execution_listenable.Subscribe

> 要約: TickEvents の PrePhysics / PostPhysics に毎フレーム呼ばれる関数を登録する。引数は前フレームからの経過秒。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that has passed between the last update and the current update.
Subscribe<native><override>(Callback:type {_(:float):void})<transacts>:cancelable
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 秒間 PrePhysics / PostPhysics を購読 → 回数・最後の DeltaTime・Cancel 後に増えないか` → `pre=30 post=30 lastDelta=0.033394 afterCancelPre=30`
