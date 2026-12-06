# vfx_creator_device.End

> 要約: エフェクトの再生を終了する。`Agent` を取るオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Ends playing the effect.
End<public>():void = external {}

# Ends the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
End<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → End` → `no error`
