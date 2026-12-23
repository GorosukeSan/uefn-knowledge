# interactable_component.Disable

> 要約: インタラクトを無効にする（プロンプトが出ず、Start も失敗する）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Disable interaction with the component. Disabled components do not provide interaction prompts.
Disable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_component{} を Disable → IsEnabled・CanInteract・Start・InteractMessage` → `isEnabled=off canInteract=fail start=fail msg="Can't Interact" started=0 succeeded=0 canceled=0`

## 仕様
- Disable 後は `IsEnabled[]` が失敗し、`CanInteract[]` と `Start[]` も失敗する。StartedEvent / SucceededEvent / CanceledEvent は 1 回も出ない（UEFN 実機の記録）。
- `fort_item_pickup_interactable_component` でも Disable すると `IsEnabled[]` が失敗し、`Succeed[P]` で拾えない（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 全部まとめて無効にする
DisableAll(Cs:[]interactable_component):void =
    for (C : Cs):
        C.Disable()
```
