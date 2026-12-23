# disposable

> 要約: 寿命が限られた物の interface（Dispose で後始末）。invalidatable はこれに IsValid を足したもの。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
    # Cleans up this object.
    Dispose<public>():void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Dispose](Dispose.md) | Cleans up this object. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `creative_prop を 2 回 Dispose（エラーにならないか）` → `doubleDispose valid=f`

## 仕様
- `Dispose` を呼ぶたびに実装が実行される（2 回呼んで `disposed | disposed`）。2 回目を無視するかは実装側。UEFN 実機の creative_prop は 2 回呼んでもエラーにならない。
