# class_and_team_selector_device

> 要約: `class_designer_device` と組み合わせ、作成したクラスをいつ・どのように `agent` が選べるかを制御するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
class_and_team_selector_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` changes class.
    # Sends the `agent` whose class changed.
    ClassSwitchedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes teams.
    # Sends the `agent` whose team changed.
    TeamSwitchedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Changes the `Agent`'s class.
    ChangeClass<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team.
    ChangeTeam<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team and class.
    ChangeTeamAndClass<public>(Agent:agent):void = external {}

    # Changes the selecting team.
    ChangeSelectorTeam<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ClassSwitchedEvent` | `ClassSwitchedEvent<public>:listenable(agent) = external {}` | `agent` のクラスが変わったときに通知する。クラスが変わった `agent` を渡す。 |
| `TeamSwitchedEvent` | `TeamSwitchedEvent<public>:listenable(agent) = external {}` | `agent` のチームが変わったときに通知する。チームが変わった `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [ChangeClass](ChangeClass.md) | `Agent` のクラスを変更する。 |
| [ChangeTeam](ChangeTeam.md) | `Agent` のチームを変更する。 |
| [ChangeTeamAndClass](ChangeTeamAndClass.md) | `Agent` のチームとクラスを変更する。 |
| [ChangeSelectorTeam](ChangeSelectorTeam.md) | 選択に使うチームを変更する。 |
