# beacon_device.RemoveAllFromShowList

> 要約: 表示リストから `agent` をすべて外す。Team Visibility の条件を満たす `agent` には引き続き表示される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes all `agent`s from the show list. `Agent`s will still see the Beacon if they meet the Team Visibility check.
RemoveAllFromShowList<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
