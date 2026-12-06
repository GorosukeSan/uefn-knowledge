# Verse.subscribable

> 要約: payload のない subscribable（subscribable(tuple()) の別名）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parameterless interface implemented by events that can be subscribed to.
subscribable<public>() := subscribable(tuple())
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(){} を subscribable() として Subscribe → Signal → Cancel → Signal` → `count=1`
