# elimination_feed_device.Activate

> 要約: このデバイスを作動させる。`Agent` を実行の instigator とするオーバーロードと、引数なしのオーバーロードがある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Activates this device. `Agent` is used as the instigator of the action.
Activate<public>(Agent:agent):void = external {}

# Activates this device.
# Requires *Activated by Team / Class* be set to `All`.
Activate<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
