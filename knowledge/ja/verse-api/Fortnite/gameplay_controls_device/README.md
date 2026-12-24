# gameplay_controls_device

> 要約: プレイヤーの操作方法を切り替えるデバイスの、共通の親です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れない型です（`<epic_internal>`）。`@editable`には、`gameplay_controls_third_person_device`か`gameplay_controls_side_scroller_device`を書きます。

## 使い方
次の例は、横スクロールの区間に入っている間だけ、操作を切り替えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

side_scroll_section_device := class(creative_device):

    @editable
    SectionArea:volume_device = volume_device{}

    @editable
    SideControls:gameplay_controls_side_scroller_device = gameplay_controls_side_scroller_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            SectionArea.AgentEntersEvent.Subscribe(OnEntered)
            SectionArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        SideControls.AddTo(Agent)

    OnExited(Agent:agent):void =
        SideControls.RemoveFrom(Agent)
```

置いたままだと、始まりから全員が横スクロールの操作になります。「開始時にプレイヤーに取り付ける」（*Add to Players on Start*）がデフォルトでオンのためです。区間の中だけにするなら、オフにしておきます。

操作はプレイヤーごとに積み重なります。`AddTo`で上に載せた操作が今の操作になり、`RemoveFrom`で外すと、その下にあった操作に戻ります。元の操作を覚えておいて戻す必要はありません。

## 動きと注意点
- 同じデバイスを2つの仕組みで使うと、片方が`RemoveFrom`を呼んだ時点で、もう片方の分も外れます。付けた回数を調べる関数も無いので、付け外しをまとめる役を一つ作ります（[共有デバイスの持ち主を作る](../../../uefn/02_SceneGraphDesign/SharedResourceRefCountOwner.md)）。
- `RemoveFromAll`は、全員から外します。1人の処理の途中で呼ばないようにします。

## 宣言
```verse
# Used to update the gameplay controls scheme based on current control mode.
gameplay_controls_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control.
    AddToAll<public>():void = external {}

    # Removes the gameplay control from the `Agent`'s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `AddTo` | 渡した人の操作に載せ、今の操作にする。 |
| `AddToAll` | 全員の操作に載せ、今の操作にする。 |
| `RemoveFrom` | 渡した人から外し、一つ前の操作に戻す。 |
| `RemoveFromAll` | 全員から外し、それぞれ一つ前の操作に戻す。 |
