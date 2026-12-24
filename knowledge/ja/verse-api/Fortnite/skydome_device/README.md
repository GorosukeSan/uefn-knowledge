# skydome_device

> 要約: 空・太陽・雲・霧などの見た目を変えるデバイスです。`@deprecated`が付いているので、新しい島では使いません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
新しく作るなら[day_sequence_device](../day_sequence_device/README.md)を使います。時間とともに変わる空と光を作れます。

すでに置いてある島では、Verseから有効と無効を切り替えられます。コードに型の名前を書くと、非推奨の警告が出ます。

## 宣言
```verse
@deprecated {Message := "This type is deprecated."}
# Controls how the sky looks, as well as giving you options for changing the sun, clouds, stars or other objects in the sky above your island. You can control the sun and moon, and add other atmospheric elements like stars, fog and clouds. You can change the color of your light source, and blend different colors for your island's sky to create the perfect atmosphere for your game.
skydome_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 空の設定を有効にする。 |
| `Disable` | 空の設定を無効にする。 |
