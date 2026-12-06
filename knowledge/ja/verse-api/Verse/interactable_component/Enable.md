# interactable_component.Enable

> 要約: インタラクトを有効にする。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
