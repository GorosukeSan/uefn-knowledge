# cinematic_sequence_device.SetPlayRate

> 要約: シーケンスの再生速度を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the playback rate of the sequence.
SetPlayRate<public>(PlayRate:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetPlayRate(2.0) → GetPlayRate、元に戻す` → `before=1.000000 after=2.000000`
