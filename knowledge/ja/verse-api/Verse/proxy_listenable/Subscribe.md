# proxy_listenable.Subscribe

> 要約: 元の listenable に直接 Subscribe したのと同じ。返る cancelable で外せる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlying listenable directly if it were accessible.
Subscribe<override>(Callback:type {_(:payload):void})<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `proxy に Subscribe → Signal(1) → Cancel → Signal(10)` → `count=1 sum=1`

## 例
```verse
using { /Verse.org/Simulation }

Watch(Source:proxy_listenable(int)):cancelable =
    Source.Subscribe(OnValue)

OnValue(Value:int):void =
    Print("value: {Value}")
```
