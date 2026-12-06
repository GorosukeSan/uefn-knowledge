# chair_device.Enable

> 要約: チェアを有効にする。要件を満たす `agent` が操作して座れるようになる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enables the Chair.
# An enabled Chair can be interacted with and occupied
# by any `agent` that meets the requirements.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
