# cinematic_sequence_device.Play

> 要約: シーケンスを再生する。デバイスが *Everyone* に設定されている場合のみ動作する。`Agent` を指定するオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Plays the sequence. This will only work when the device is set to *Everyone*
Play<public>():void = external {}

# Plays the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Play<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play() → 0.5 秒後、Play(P) → 0.5 秒後の位置` → `play(): time=NaN frame=0 rate=1.000000 | play(P) called: time=NaN frame=0 rate=1.000000`

## 注意点
- *Everyone* 設定のときのみ動作
