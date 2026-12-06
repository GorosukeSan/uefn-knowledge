# healing_cactus_device.Burst

> 要約: デバイスが有効なら植物を破裂させる。トリガーした`agent`を渡せる。`agent`がない場合、`Heal Targets`が`Everyone`のときだけプレイヤーが回復する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>(Agent:agent):void = external {}

# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
