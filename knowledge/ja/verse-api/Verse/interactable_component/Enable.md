# interactable_component.Enable

> 要約: インタラクトを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Enable interaction with the component.
Enable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_component{} を Disable → Enable → IsEnabled・CanInteract・Start` → `isEnabled=on canInteract=ok start=ok started=1 succeeded=1 canceled=0`

## 仕様
- digest の説明は「component のインタラクトを有効にする」だけ。`Disable` してから `Enable` すると `IsEnabled[]` が成功、`CanInteract[]` が成功、`Start[]` が成功し、各イベントが 1 回ずつ出る（UEFN 実機の記録）。
- 何もしない既定は有効。`Enable` を呼ばなくても、付けた直後は `IsEnabled[]` が成功する（UEFN 実機の記録: `default=on`）。
- `fort_item_pickup_interactable_component` は `Enable` を上書きしており（digest）、Disable → Enable で `CanInteract[]` が成功に戻る（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 一定時間だけ無効にする
DisableFor(C:interactable_component, Seconds:float)<suspends>:void =
    C.Disable()
    Sleep(Seconds)
    C.Enable()
```
