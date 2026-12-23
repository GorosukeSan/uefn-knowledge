# fire_volume_device

> 要約: オブジェクト・地形・建物が燃えることを許可または防止するエリアを指定するデバイス。`effect_volume_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
fire_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Extinguishes objects inside this device area.
    Extinguish<public>():void = external {}

    # Ignites objects inside this device area.
    Ignite<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Extinguish](Extinguish.md) | Extinguishes objects inside this device area. |
| [Ignite](Ignite.md) | Ignites objects inside this device area. |

## 実機での挙動
<!-- CHK:BEGIN -->
