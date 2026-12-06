# interactable_component.Disable

> 要約: インタラクトを無効にする（プロンプトが出ず、Start も失敗する）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
