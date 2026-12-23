# skydome_device

> 要約: 空の見た目や太陽・雲・星などを制御するデバイス。非推奨。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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

- `@deprecated {Message := "This type is deprecated."}`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 非推奨。
