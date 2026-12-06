# end_game_device.Activate

> 要約: ラウンド／ゲームを終了する。*Activating Team* が有効な場合は `Agent` のチームで終了するか判定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
Activate<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
