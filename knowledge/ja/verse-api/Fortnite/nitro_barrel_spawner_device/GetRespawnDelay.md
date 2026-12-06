# nitro_barrel_spawner_device.GetRespawnDelay

> 要約: 爆発してからリスポーンする（許可されている場合）までの遅延を秒で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the delay between exploding and respawning (if allowed), in seconds.
GetRespawnDelay<public>():float = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
