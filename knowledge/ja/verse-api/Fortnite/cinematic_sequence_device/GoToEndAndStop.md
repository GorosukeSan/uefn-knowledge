# cinematic_sequence_device.GoToEndAndStop

> 要約: シーケンスを終端へ移動して停止する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Go to the end and stop the sequence.
GoToEndAndStop<public>():void = external {}

# Go to the end and stop the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
GoToEndAndStop<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GoToEndAndStop → 位置と StoppedEvent` → `length=0.000000 time=NaN frame=0 rate=1.000000 stoppedEvents=0`
