# guard_spawner_device.SetName

> 要約: ガードの名前を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the name of the guard in the hire the guard conversation and elimination feed.
SetName<public>(InText:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetName("ProbeGuard") → GetName` → `before= after=ProbeGuard`
