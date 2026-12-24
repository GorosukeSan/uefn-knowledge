# elimination_feed_device

> 要約: エリミネーションフィード（撃破表示）にカスタムメッセージを送るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to send custom messages to the elimination feed.
elimination_feed_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device. `Agent` is used as the instigator of the action.
    Activate<public>(Agent:agent):void = external {}

    # Activates this device.
    # Requires *Activated by Team / Class* be set to `All`.
    Activate<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Activate` | このデバイスを作動させる。`Agent` を実行の instigator とするオーバーロードと、引数なしのオーバーロードがある。 |
