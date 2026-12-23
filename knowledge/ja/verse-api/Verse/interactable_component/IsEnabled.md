# interactable_component.IsEnabled

> 要約: インタラクトが有効なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is enabled, fails if it’s disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → Disable → Enable` → `default=on afterDisable=off afterEnable=on`
- 片側だけ確認（v44.00 実機）: `Disable 中に Start[]` → `startWhileDisabled=fail started=0 succeeded=0 canceled=0`

## 仕様
- 付けた直後は有効（UEFN 実機の記録: `default=on`）。`Disable` で失敗、`Enable` で成功に戻る（`afterDisable=off afterEnable=on`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 有効なものを数える
CountEnabled(Cs:[]interactable_component)<transacts>:int =
    var N:int = 0
    for (C : Cs, C.IsEnabled[]):
        set N += 1
    N
```
