# vfx_creator_device.EndForAll

> 要約: すべての `agent` の位置でエフェクトを終了する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
EndForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `BeginForAll → EndForAll` → `no error`

## 注意点
- *Stick to Player* が有効な場合のみ有効。
