# vfx_creator_device.TogglePause

> 要約: エフェクトが再生中なら一時停止し、一時停止中なら再開する。一時停止するとエフェクトはその場で静止する。`Agent` を取るオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
TogglePause<public>():void = external {}

# Pauses the effect at `Agent`'s locations if it is playing, or resumes the effect if it is paused.
# When paused the effect freezes in place.
TogglePause<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → TogglePause() ×2 → TogglePause(P) ×2 → End` → `no error`
