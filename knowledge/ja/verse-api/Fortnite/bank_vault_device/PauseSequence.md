# bank_vault_device.PauseSequence

> 要約: 手順を止める（弱点にダメージが入らなくなる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
PauseSequence<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartSequence → PauseSequence → 0.5 秒の体力 → StartSequence で再開` → `sequenceAfterPause=false health 750.000000->750.000000 (0.5s) afterResume=true`
