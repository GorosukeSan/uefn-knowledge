# teleporter_device.ActivateLinkToTarget

> 要約: リンクを有効にして、現在の目的地のテレポーターが `agent` をこの出発点のテレポーターへ戻せるようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin teleporter. Both origin and destination teleporters need to have this activated to work as expected.
ActivateLinkToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 正しく動作させるには、出発点と目的地の両方で有効にする必要がある。
