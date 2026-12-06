# class_and_team_selector_device

> 要約: `class_designer_device` と組み合わせ、作成したクラスをいつ・どのように `agent` が選べるかを制御するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
class_and_team_selector_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ClassSwitchedEvent` | `ClassSwitchedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` changes class. Sends the `agent` whose class changed. |
| `TeamSwitchedEvent` | `TeamSwitchedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` changes teams. Sends the `agent` whose team changed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ChangeClass](ChangeClass.md) | Changes the `Agent`'s class. |
| [ChangeTeam](ChangeTeam.md) | Changes the `Agent`'s team. |
| [ChangeTeamAndClass](ChangeTeamAndClass.md) | Changes the `Agent`'s team and class. |
| [ChangeSelectorTeam](ChangeSelectorTeam.md) | Changes the selecting team. |
