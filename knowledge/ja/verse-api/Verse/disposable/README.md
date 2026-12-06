# disposable

> 要約: 寿命が限られた物の interface（Dispose で後始末）。invalidatable はこれに IsValid を足したもの。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Dispose](Dispose.md) | Cleans up this object. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `creative_prop を 2 回 Dispose（エラーにならないか）` → `doubleDispose valid=f`
