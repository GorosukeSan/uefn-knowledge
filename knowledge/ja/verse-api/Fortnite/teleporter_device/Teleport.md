# teleporter_device.Teleport

> 要約: agent をこのテレポーターの位置へ送る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleport `Agent` to this device.
Teleport<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to this device.
Teleport<public>(Prop:creative_prop):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `プレイヤーを Teleport → 移動量と、デバイスとの距離` → `moved=1952.908582 distToDevice=77.149998`
