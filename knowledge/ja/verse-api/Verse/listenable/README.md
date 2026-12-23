# listenable

> 要約: Await と Subscribe ができる interface（awaitable と subscribable の組み合わせ）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parametric interface combining `awaitable` and `subscribable`.
listenable<native><public>(payload:type) := interface(awaitable(payload), subscribable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/listenable:)Verse_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_listenable_Variance_Inherited](Verse_listenable_Variance_Inherited.md) |  |

## 実機での挙動
- v44.00: `event(int) を listenable(int) として Subscribe と Await → Signal(4)` → `await=4 sum=0`（予想 `await=4 sum=4` と違う）
