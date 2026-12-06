# audio_mixer_device.Unregister

> 要約: *CanBeHeardBy* が Registered Players または NonRegisteredPlayers のとき、`Agent` を対象から外す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
Unregister<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
