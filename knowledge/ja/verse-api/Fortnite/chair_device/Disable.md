# chair_device.Disable

> 要約: チェアを無効にする。無効なチェアは操作できず、座っている `agent` は排出される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables the Chair.
# A disabled Chair cannot be interacted with
# and any `agent` currently occupying the Chair will be ejected.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
