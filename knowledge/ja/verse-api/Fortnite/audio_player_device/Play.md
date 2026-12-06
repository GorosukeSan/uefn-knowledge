# audio_player_device.Play

> 要約: `Agent` 向けにこのデバイスから音声を再生する。引数なしのオーバーロードもある。`Agent` 指定版はデバイスが *Heard by Instigator* のときのみ使える。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts playing audio from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
Play<public>(Agent:agent):void = external {}

# Starts playing audio from this device.
Play<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Agent` 指定版は *Heard by Instigator* 設定のときのみ
