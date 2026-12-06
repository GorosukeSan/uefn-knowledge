# beacon_device.RemoveFromShowList

> 要約: 表示リストから `Agent` を外す。Team Visibility の条件を満たしていれば引き続き表示される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
RemoveFromShowList<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
