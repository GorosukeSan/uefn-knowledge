# cinematic_sequence_device.Stop

> 要約: シーケンスを停止する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Stops the sequence.
Stop<public>():void = external {}

# Stops the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Stop<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → StoppedEvent を購読して Stop` → `stoppedEvents=0 time=NaN frame=0 rate=1.000000`
