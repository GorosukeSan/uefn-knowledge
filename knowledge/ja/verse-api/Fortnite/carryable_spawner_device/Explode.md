# carryable_spawner_device.Explode

> 要約: キャリアブルが存在すれば爆発させる。`Agent` を渡すオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Explode the carryable, if it exists.
Explode<public>():void = external {}

# Explode the carryable, if it exists.
# Assigns the provided `agent` as the explosion instigator.
Explode<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
