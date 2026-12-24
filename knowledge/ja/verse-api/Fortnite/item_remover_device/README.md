# item_remover_device

> 要約: プレイヤーの持ち物からアイテムを取り除くデバイスです。落とさせることも、消すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
エリアを出るときに貸し出した武器を回収する、ダウンした人に持ち物を落とさせる、といった場面で使います。どのアイテムが対象かは、設定の「影響を受けるオブジェクト」（*Affected Objects*）で決めます。渡す側の[item_granter_device](../item_granter_device/README.md)と対にして使うことが多いデバイスです。

## 使い方
次の例は、射撃場に入ると武器を渡し、出ると回収します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shooting_range_device := class(creative_device):

    @editable
    RangeArea:volume_device = volume_device{}

    @editable
    WeaponGranter:item_granter_device = item_granter_device{}

    @editable
    WeaponRemover:item_remover_device = item_remover_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            RangeArea.AgentEntersEvent.Subscribe(OnEntered)
            RangeArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        WeaponGranter.GrantItem(Agent)

    OnExited(Agent:agent):void =
        WeaponRemover.Remove(Agent)
```

何を取り除くかは、Verseからは指定できません。デフォルトで対象になるのは、このデバイスに登録した物だけです。貸し出す武器は、渡す側と取り除く側の両方に登録しておきます。レアリティが違う物は別の物として扱われるので、違いを問わず回収するなら「選択したアイテムの全てのバリエーションを削除する」（*Remove All Variations of the Selected Item*）をオンにします。

Verseで作ったアイテムのentityを確実に取り戻したい場合は、配った時点でentityを控えておく方法があります（[配ったアイテムの回収](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)）。

## 宣言
```verse
# Used to cause `agent`s to drop or lose items from their inventory. For example, if an `agent` is *Down But Not Out*, they could drop items from their inventory, and other `agent`s could then pick up those items.
item_remover_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
    Remove<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Remove` | その人の持ち物から、「影響を受けるオブジェクト」で決めた物を取り除く。 |
