# class_and_team_selector_device

> 要約: プレイヤーのクラスやチームを、エディタで決めておいた行き先に切り替えるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「衛生兵になる」ボタンや、チーム分けの部屋のように、役割や所属を途中で変えるときに使います。クラスの中身（体力や装備）は[class_designer_device](../class_designer_device/README.md)で作り、このデバイスは「いつ、誰を切り替えるか」を受け持ちます。

チームをコードで計算して決めたいとき、例えば人数の少ない方へ入れるときは、[fort_team_collection](../fort_team_collection/README.md)の`AddToTeam`のほうが向いています（[チーム分けのサンプル](../../../uefn/06_Samples/TeamBalance.md)）。画面から本人に選ばせるなら[class_selector_ui_device](../class_selector_ui_device/README.md)があります。

## 使い方
どの関数も、渡すのは切り替える人だけです。行き先のクラスやチームは引数にないので、役割の数だけデバイスを置いて、エディタの「切り替え先のクラス」（*Class to Switch To*）と「切り替え先のチーム」（*Team To Switch To*）で行き先を分けます。次の例は、衛生兵のボタンを押した人を切り替えて、切り替わったことを知らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

medic_locker_device := class(creative_device):

    @editable
    MedicButton:button_device = button_device{}

    # 「切り替え先のクラス」を衛生兵のクラス ID にしておく
    @editable
    MedicSelector:class_and_team_selector_device = class_and_team_selector_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    ChangedText<localizes>:message = "衛生兵になりました"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            MedicButton.InteractedWithEvent.Subscribe(OnPressed)
            MedicSelector.ClassSwitchedEvent.Subscribe(OnClassSwitched)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        MedicSelector.ChangeClass(Agent)

    OnClassSwitched(Agent:agent):void =
        HUDMessage.Show(Agent, ChangedText)
```

お知らせを`ChangeClass`の次の行ではなく`ClassSwitchedEvent`で出しているので、実際に切り替わった人だけに出ます。このデバイスは、周りの範囲に入っただけでも、その人を切り替えます。ボタンを押した人だけにしたいなら、プレイヤーの手の届かない場所に置きます。

## 動きと注意点
- 置いたままの設定では、`ChangeTeam`や`ChangeTeamAndClass`を呼んでもチームは変わりませんでした（v44.00）。行き先が、クラスもチームも「上書きしない」だからです。「呼んだのに変わらない」ときは、まずエディタの行き先を見ます。
- 「切り替えでプレイヤーをリスポーンする」（*Respawn Player On Switch*）がオンだと、その切り替えは「撃破」としても届きます。終了の判定に撃破の数を使っている島では、開始直後に終わってしまうことがあります（[撃破とリスポーン](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)の11・12）。
- ラウンドごとにクラスを掛け直すと、持ち物が消えます。クラスは開始時に1回だけ掛け、武器はVerseから配る分け方が扱いやすいです（[クラスとアイテム](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)の1）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ClassSwitchedEvent` | `listenable(agent)` | クラスが変わったときに届く。変わった人を渡す。 |
| `TeamSwitchedEvent` | `listenable(agent)` | チームが変わったときに届く。変わった人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ChangeClass` | その人のクラスを切り替える。 |
| `ChangeTeam` | その人のチームを切り替える。 |
| `ChangeTeamAndClass` | チームとクラスを一緒に切り替える。 |
| `ChangeSelectorTeam` | 選択に使うチームを切り替える。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [クラスの中身を作るclass_designer_device](../class_designer_device/README.md)
- [アイテム付与・インベントリ・クラス設定](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
