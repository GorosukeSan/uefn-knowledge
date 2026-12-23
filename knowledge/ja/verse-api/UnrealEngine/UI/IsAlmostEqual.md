# UI.IsAlmostEqual

> 要約: 2 つの vector2 の各成分の差が AbsoluteTolerance 以内なら成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/UI:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `差 0.05 / 0.2 / 0.5 を許容 0.1 / 0.1 / 0.5` → `in=ok out=fail edge=ok`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Close(A:vector2, B:vector2)<computes>:logic =
    if (IsAlmostEqual[A, B, 0.01]):
        true
    else:
        false
```
