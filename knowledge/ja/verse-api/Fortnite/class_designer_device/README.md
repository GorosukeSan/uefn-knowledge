# class_designer_device

> 要約: `class_and_team_selector_device` と組み合わせてクラスベースのゲームプレイを作るデバイス。クラスの属性とインベントリ装備を定義する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used together with `class_and_team_selector_device` to create class based gameplay. Defines custom class attributes and inventory loadouts.
class_designer_device<public> := class<concrete><final>(creative_device_base):
    # Returns an array of agents that are currently of *Class* defined by this device.
    GetClassMembers<public>()<reads>:[]agent = external {}

    # Is true if `Agent` is on *Class* defined by this device.
    IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetClassMembers](GetClassMembers.md) | Returns an array of agents that are currently of *Class* defined by this device. |
| [IsOfClass](IsOfClass.md) | Is true if `Agent` is on *Class* defined by this device. |

## 実機での挙動
<!-- CHK:BEGIN -->
