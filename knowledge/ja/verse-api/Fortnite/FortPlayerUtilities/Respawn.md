# FortPlayerUtilities.Respawn

> 要約: `InAgent` のキャラクターを `RespawnPosition` でリスポーンし、`RespawnRotation` のヨー角を適用する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Respawns the character for `InAgent` at the provided `RespawnPosition` and applies the yaw of `RespawnRotation`.
(InAgent:agent).Respawn<native><public>(RespawnPosition:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, RespawnRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:void

@available {MinUploadedAtFNVersion := 4400}
# Respawns the character for `InAgent` at the translation of `RespawnTransform` and applies the yaw of its rotation.
(InAgent:agent).Respawn<native><public>(RespawnTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.Respawn(...)` と呼ぶ
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `生きているプレイヤーに Respawn(今の位置 + 前 200) → 位置` → `before=(L=-3.283064,U=102.849461,F=-245.795120) after=(L=-10.700413,U=161.942686,F=-45.795120) sameChar=t`
