# popup_dialog_device.Hide

> 要約: ポップアップを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Hides the popup from `Agent`.
Hide<public>(Agent:agent):void = external {}

# Hides the popup from all `agent`s in the experience.
Hide<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
