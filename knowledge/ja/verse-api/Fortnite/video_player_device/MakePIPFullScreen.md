# video_player_device.MakePIPFullScreen

> 要約: `Agent` のピクチャー・イン・ピクチャーの映像をフルスクリーンにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Transitions the picture-in-picture video to full screen for `Agent`.
MakePIPFullScreen<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
