# sentry_device.Pacify

> 要約: セントリーをなだめ状態にして、警戒（攻撃）状態に入らないようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
Pacify<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
