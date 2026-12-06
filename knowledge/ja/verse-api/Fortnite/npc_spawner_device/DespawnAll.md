# npc_spawner_device.DespawnAll

> 要約: すべてのキャラクターをデスポーンさせる。`Instigator`を渡すと、その`agent`が排除した扱いになる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters.
DespawnAll<public>(Instigator:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
