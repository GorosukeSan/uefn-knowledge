# Verse.subscribable

> 要約: payload のない subscribable（`subscribable(tuple())` の別名）。`Subscribe(Callback)` で購読し、返る `cancelable` の `Cancel()` で解除する。`Signal` は持たない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parameterless interface implemented by events that can be subscribed to.
subscribable<public>() := subscribable(tuple())
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(){} を subscribable() として Subscribe → Signal → Cancel → Signal` → `count=1`

## 例
```verse
Counter := class:
    var Count:int = 0
    OnSignal():void = set Count += 1

Watch(S:subscribable(), C:Counter):cancelable = S.Subscribe(C.OnSignal)
```
