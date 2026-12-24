# lock_device

> 要約: ドアの鍵と開け閉めをVerseから操作するデバイスです。ドアの付いたアセットに付けて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
決まった人だけが通れる扉や、時間で閉まる門に使います。ドアの付いていない壁を消して通したいなら、[barrier_device](../barrier_device/README.md)や[creative_prop](../creative_prop/README.md)を使います。

## 使い方
次の例は、ボタンを押すと5秒だけ開く自動ロックの扉です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

auto_lock_door_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    Door:lock_device = lock_device{}

    @editable
    OpenSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := OpenButton.InteractedWithEvent.Await()
            Door.Unlock(Agent)
            Door.Open(Agent)
            Sleep(OpenSeconds)
            Door.Close(Agent)
            Door.Lock(Agent)
```

デフォルトでは、ドアは閉まり、鍵も掛かった状態で始まります。

鍵とドアの開け閉めは別々の操作です。鍵を外しただけではドアは動かず、閉めただけでは鍵は掛かりません。開けるときは`Unlock`から`Open`、戻すときは`Close`から`Lock`の順に、組で呼びます。

## 動きと注意点
- どの関数にも、操作した人として`agent`を渡します。時間で勝手に閉まる場面でも必要なので、例では開けた人をそのまま使っています。誰もいないきっかけで動かすなら、`GetPlayspace().GetPlayers()`から1人選んで渡します。
- 今開いているか、鍵が掛かっているかを調べる関数はありません。`ToggleLocked`と`ToggleOpened`は今の状態の反対にするので、状態がずれると逆に動きます。決まった状態にしたい所では、`Lock`や`Close`の方を使います。

## 宣言
```verse
# Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
lock_device<public> := class<concrete><final>(creative_device_base):
    # Locks the door. `Agent` is the instigator of the action.
    Lock<public>(Agent:agent):void = external {}

    # Unlocks the door. `Agent` is the instigator of the action.
    Unlock<public>(Agent:agent):void = external {}

    # Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
    ToggleLocked<public>(Agent:agent):void = external {}

    # Opens the door. `Agent` is the instigator of the action.
    Open<public>(Agent:agent):void = external {}

    # Closes the door. `Agent` is the instigator of the action.
    Close<public>(Agent:agent):void = external {}

    # Toggles between `Open` and `Close`. `Agent` is the instigator of the action.
    ToggleOpened<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Lock` | 鍵を掛ける。 |
| `Unlock` | 鍵を外す。 |
| `ToggleLocked` | 鍵を今と反対の状態にする。 |
| `Open` | ドアを開ける。 |
| `Close` | ドアを閉める。 |
| `ToggleOpened` | ドアを今と反対の状態にする。 |
