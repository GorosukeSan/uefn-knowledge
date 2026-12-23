# event.Subscribe

> 要約: Signal のたびに呼ばれる関数を登録する。戻り値の cancelable を Cancel すると外れる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Registers `Callback` to be invoked each time `Signal` is called.
# Call `Cancel` on the returned `cancelable` to unregister `Callback`.
Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じ関数を 2 回 Subscribe → Signal(5) → 片方 Cancel → Signal(1) → 両方 Cancel → Signal(100)` → `count=2 sum=10 | afterCancelOne count=3 sum=11`
- 確認済み（v44.00 実機、Await した側と Subscribe した側の両方の記録・購読を Cancel した後に届かないこと）: `event(int) を 2 つの Await と 1 つの Subscribe で待ち、Signal の数・購読の Cancel・proxy_listenable 経由の受信を数える` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## 例
```verse
counter := class:
    var Count:int = 0
    OnSignal(X:int):void =
        set Count += X
Listen(E:event(int), C:counter):cancelable = E.Subscribe(C.OnSignal)
```
