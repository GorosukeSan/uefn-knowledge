# signalable

> 要約: Signal できるものの interface（event が実装する）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be signaled.
# Can be used with `awaitable`, `subscribable`, or both (see: `listenable`).
signalable<native><public>(payload:type) := interface:
    (/Verse.org/Verse/signalable:)Verse_signalable_Variance<private>(:payload):tuple() = external {}

    # Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
    Signal<native_callable><public>(Val:payload):void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_signalable_Variance](Verse_signalable_Variance.md) |  |
| [Signal](Signal.md) | Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `signalable(int) 経由で Signal を 2 回` → `count=2 sum=3`
