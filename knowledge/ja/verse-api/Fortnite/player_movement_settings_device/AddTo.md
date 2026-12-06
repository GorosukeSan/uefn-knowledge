# player_movement_settings_device.AddTo

> 要約: 移動設定を`Agent`に追加し、最も優先度が高ければ有効にする。最も優先度が高いデバイスがプレイヤーとテストプレイヤーに適用され、同順位なら最後に適用されたものが優先される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the movement settings to the provided agent, activating if it is in the highest priority.
# * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
# * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
AddTo<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- ガードなどのNPCエージェントのように、対応していない`agent`では失敗する。
