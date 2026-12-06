# post_process_device.BlendIn

> 要約: ポストプロセス効果を、起動した`Agent`に対してだけ設定された強度までブレンドインし始める。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Starts blending in the post process effect to the set strength only for the instigating `Agent`.
BlendIn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
