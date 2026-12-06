# chair_device.Eject

> 要約: チェアに座っている `agent` を排出する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Ejects any `agent` currently in the chair.
Eject<public>():void = external {}

# Makes `Agent` exit this chair if they are currently in the chair.
Eject<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
