# gameplay_controls_device.AddToAll

> 要約: ゲームプレイコントロールをすべての`Agent`のコントロールスタックに追加し、アクティブなコントロールにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control.
AddToAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
