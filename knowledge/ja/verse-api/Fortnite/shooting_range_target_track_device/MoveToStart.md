# shooting_range_target_track_device.MoveToStart

> 要約: ターゲットをトラックの始端へ向けて移動させ始める。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts the target moving toward the start of the track.
MoveToStart<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MoveToStart` → `no error`
