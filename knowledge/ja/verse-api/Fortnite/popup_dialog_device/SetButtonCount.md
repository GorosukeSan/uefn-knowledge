# popup_dialog_device.SetButtonCount

> 要約: ポップアップが持つボタンの数を設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the number of buttons this popup has.
# Button Count is not updated on active Popups.
SetButtonCount<public>(Count:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 表示中のポップアップには反映されない。
