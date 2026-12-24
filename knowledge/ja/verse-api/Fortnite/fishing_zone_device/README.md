# fishing_zone_device

> 要約: 釣りができる場所を作るデバイスです。釣った人をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
釣り大会や、魚を素材にするゲームに使います。釣れる物は、バトルロイヤルと同じ物か、デバイスに登録したアイテムから選べます。釣りざおはこのデバイスから出ないので、[item_granter_device](../item_granter_device/README.md)などで渡しておきます。

## 使い方
次の例は、ボタンで始まる2分間の釣り大会です。一番多く釣った人に賞品を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

fishing_contest_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    FishingZone:fishing_zone_device = fishing_zone_device{}

    @editable
    PrizeGranter:item_granter_device = item_granter_device{}

    @editable
    ContestSeconds:float = 120.0

    var CatchCounts:[agent]int = map{}
    var MaybeLeader:?agent = false
    var LeaderCount:int = 0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            set CatchCounts = map{}
            set MaybeLeader = false
            set LeaderCount = 0
            race:
                CountCatches()
                Sleep(ContestSeconds)
            if (Winner := MaybeLeader?):
                PrizeGranter.GrantItem(Winner)

    CountCatches()<suspends>:void =
        loop:
            Agent := FishingZone.CaughtEvent.Await()
            Count := (CatchCounts[Agent] or 0) + 1
            if (set CatchCounts[Agent] = Count) {}
            if (Count > LeaderCount):
                set LeaderCount = Count
                set MaybeLeader = option{Agent}
```

`race`で、釣れた数を数え続ける処理と制限時間を並べています。時間が来ると数える処理も止まるので、終わった後に釣った分は入りません。同じ数の人がいたときは、先にその数へ届いた人が勝ちます。

### 残りがなくなる釣り場にする
デフォルトでは何回でも釣れ、釣った物も減りません。「早い者勝ちで、釣り尽くしたら終わり」にするには、設定を2つ変えます。「プールのタイプ」（*Pool Type*）は「仕掛けのインベントリ」（*Device Inventory*）にし、「回収されたアイテムを取り除く」（*Remove Caught Items*）をオンにします。

- `EmptyEvent`は、最後の一つを釣った人を渡します。
- `Restock`は、釣られてなくなった物をデバイスに戻します。「プールのタイプ」が「仕掛けのインベントリ」のときだけ働きます。
- `Reset`が戻すのは使える回数の方で、釣られた物は戻しません。回数を制限した場合（「使用のタイプ」（*Usage Type*））に使います。

## 宣言
```verse
# Used to add fishing mechanics to experiences, such as:
# * Fishing competitions between players.
# * Collecting fish as a resource.
# * Fishing minigames with their own rewards.
fishing_zone_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` catches a fish.
    # Sends the `agent` that caught the fish.
    CaughtEvent<public>:listenable(agent) = external {}

    # Signaled when all items have been caught and removed.
    # Sends the `agent` that caught the last fish.
    EmptyEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the number of available uses for this device back to *Uses Allowed*.
    (/Fortnite.com/Devices/fishing_zone_device:)Reset<public>():void = external {}

    # Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
    Restock<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CaughtEvent` | `listenable(agent)` | 釣った人を渡す。 |
| `EmptyEvent` | `listenable(agent)` | 釣れる物がなくなったときに、最後に釣った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Reset` | 使える回数を最初の値に戻す。 |
| `Restock` | 釣られてなくなった物を戻す。「プールのタイプ」が「仕掛けのインベントリ」のときだけ働く。 |
