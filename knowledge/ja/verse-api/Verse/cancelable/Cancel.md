# cancelable.Cancel

> 要約: 購読などを解除する。2 回呼んでもよいか確認。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Prevents any current or future work from completing.
Cancel<native_callable><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Cancel() を 2 回 → Signal` → `calls=0 (no error)`
- 確認済み（v44.00 実機、Cancel した後だけ受信が止まり、もう一方の購読は続いたこと）: `event(int) を 2 つの Await と 1 つの Subscribe で待ち、Signal の数・購読の Cancel・proxy_listenable 経由の受信を数える` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

cancel_example := class(creative_device):
    var Handle:?cancelable = false

    OnBegin<override>()<suspends>:void =
        Gate := event(){}
        set Handle = option{Gate.Subscribe(OnSignal)}
        Gate.Signal()
        # 購読を解除する。以降の Signal ではもう呼ばれない
        if (H := Handle?):
            H.Cancel()
        Gate.Signal()

    OnSignal():void =
        Print("signaled")
```
