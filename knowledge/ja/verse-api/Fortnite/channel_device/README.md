# channel_device

> 要約: 受け取った合図を、そのままつないだデバイスへ流す中継役です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
Verseのコードと、エディタのイベントバインディングをつなぐときに役立ちます。Verseからは「合図を送る」だけにしておき、何が動くかはエディタでつなぐ形にすると、演出の担当者がコードに触らずに反応を増やせます。

Verseのコードの中だけで合図を送り合うなら、デバイスを置かずに`event`を使う方が簡単です。

## 使い方
次の例は、3つのスイッチがすべて押されたら合図を1回送ります。扉を開ける、音を鳴らすといった反応は、このチャンネルデバイスにエディタでつなぎます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

all_switches_device := class(creative_device):

    @editable
    Switches:[]button_device = array{}

    # 扉や音は、エディタでここにつなぐ
    @editable
    SolvedChannel:channel_device = channel_device{}

    var PressedCount:int = 0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        for (Switch : Switches):
            # 同じスイッチを何度も数えない
            Switch.SetMaxTriggerCount(1)
            set Subscriptions += array{Switch.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        set PressedCount += 1
        if (PressedCount = Switches.Length):
            SolvedChannel.Transmit(option{Agent})
```

`Transmit`の引数は`?agent`です。きっかけになった人がいれば`option{Agent}`、いなければ`false`を渡します。つないだ先が「作動させた人にアイテムを渡す」ような動きをする場合は、人を渡さないと相手が決まりません。

離れた場所のチャンネルどうしは、つながなくても合図を送り合えます。送る側の「配信するグローバルイベントの名前」（*Broadcast Global Event Name*）と、受ける側の「待機するグローバルイベントの名前」（*Listen for Global Event Name*）に、同じ名前を入れます。

反対に、エディタでつないだデバイスの合図をVerseで受けるには、`ReceivedTransmitEvent`を待ちます。

## 宣言
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when either `Transmit` is called.
    ReceivedTransmitEvent<public>:listenable(?agent) = external {}

    # Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
    Transmit<public>(Agent:?agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `listenable(?agent)` | 合図を受け取ったときに届く。きっかけの人がいれば渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Transmit` | 合図を送る。きっかけの人がいなければ`false`を渡す。 |
