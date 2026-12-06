# roly_poly.HealedEvent

> 要約: ローリーポリーが回復されたときに通知されるイベント。`healing_result` を送る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when healing is applied to the Roly Poly.
HealedEvent<override>():listenable(healing_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
