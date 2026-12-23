# subscribable

> 要約: Subscribe で関数を登録できる interface。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be subscribed to.
# Matched with `signalable.`
subscribable<native><public>(t:type) := interface:
    (/Verse.org/Verse/subscribable:)Verse_subscribable_Variance<private>():tuple(t) = external {}

    # Registers `Callback` to be invoked on matching calls to `signable.Signal`.
    # Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
    Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_subscribable_Variance](Verse_subscribable_Variance.md) |  |
| [Subscribe](Subscribe.md) | Registers `Callback` to be invoked on matching calls to `signable.Signal`. Returns an unsubscriber object. Call `cancela |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(int) を subscribable(int) として Subscribe → Signal(6)` → `count=1 sum=6`
- 片側だけ確認（v44.00 実機）: `Subscribe を 2 つ、spawn した Await を 1 つ。Signal(2) の後 1 フレーム待つ` → `count=2 sum=2004`
