# item_shop_device

> 要約: 作動させると、Fortniteのアイテムショップを開けるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
島の中から、Fortniteのアイテムショップへ案内するときに使います。Verseにあるのは有効と無効の切り替えだけで、特定の人に開かせる関数や、買ったことを知らせるイベントはありません。

島の中のコインで武器を売るような、自分で作るお店とは別の物です。そちらは[お店のサンプル](../../../uefn/06_Samples/ItemShop.md)を見てください。

## 宣言
```verse
# Allows the item shop to be opened when activated
item_shop_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
