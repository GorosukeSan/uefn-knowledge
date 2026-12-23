# invalidatable.IsValid

> 要約: まだ有効なら成功する（Dispose などで消えた後は失敗）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Succeeds if this object is still valid.
IsValid<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `invalidatable として IsValid → Dispose → IsValid → もう一度 Dispose` → `before=t afterDispose=f afterSecondDispose=f`

## 例
```verse
using { /Verse.org/Simulation }

Report(Target:invalidatable):void =
    if (Target.IsValid[]):
        Print("まだ有効")
    else:
        Print("無効になった")
```
