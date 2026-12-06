# popup_dialog_device.Show

> 要約: ポップアップを表示する。`Agent`を渡すと、そのプレイヤーに対してだけ表示する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Shows the popup to `Agent`.
Show<public>(Agent:agent):void = external {}

# Shows the popup to all `agent`s in the experience.
Show<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
