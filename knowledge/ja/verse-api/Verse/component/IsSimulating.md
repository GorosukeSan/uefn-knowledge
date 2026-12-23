# component.IsSimulating

> 要約: component がシミュレーション中（OnBeginSimulation 後、OnEndSimulation 前）なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is currently simulating.
# * After `OnBeginSimulation` is called this call succeeds.
# * After `OnEndSimulation` is called this call fails.
IsSimulating<native><final><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddComponents 直後の IsSimulating[]` → `true`

## 仕様
- 同じ `AddComponents` の配列で、尋ねる側を相手より前に並べた場合、尋ねる側の `OnBeginSimulation` の中で相手に `IsSimulating[]` を呼ぶと失敗した（相手はまだ開始前）。相手を先に並べると成功した（確認済み（v43.00 実機））。並び順に頼らず、`OnSimulate` の冒頭の `Sleep(0.0)` の後で確認する。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Running()<reads>:logic =
        if (IsSimulating[]) then true else false
```
