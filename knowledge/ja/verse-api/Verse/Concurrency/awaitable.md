# Concurrency.awaitable

> 要約: payload のない awaitable（awaitable(void) の別名）。spawn{} した void のタスクなどが当てはまる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Concurrency`

## 宣言
```verse
awaitable<public>() := awaitable(void)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `spawn{Sleep(0.1)} を awaitable() として Await` → `done`
