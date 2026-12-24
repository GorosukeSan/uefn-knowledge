# item_placer_device

> 要約: 拾えるアイテムをワールドに置くデバイスです。Verseでできるのは、有効と無効の切り替えだけです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
拾えるアイテムを置くだけで、拾われたことをコードで知る必要がないときに使います。イベントを持たないので、「誰が拾ったか」で何かを起こしたいなら[item_spawner_device](../item_spawner_device/README.md)を選びます。決まった人へ直接渡すなら[item_granter_device](../item_granter_device/README.md)です。

## 宣言
```verse
# Allows pickup items to be placed in the world..
item_placer_device<public> := class<concrete><final>(creative_device_base):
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
