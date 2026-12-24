# earth_sprite_device

> 要約: 武器を渡すと、別の武器やアイテムと交換してくれるアーススプライトを出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
余った武器を良い物に替える、運試しの交換所に使います。何が返ってくるかは、ランダムなレジェンダリー武器か、設定で決めたアイテムのリストです。

## 使い方
次の例は、3分ごとに全員の交換回数を戻し、もう一度交換できるようにします。

先に、回数の数え方を設定で変えます。「取引上限」（*Trade Limit*）のデフォルトは1回で、「全体のカウントに追加」（*Add to Global Count*）は「はい」です。この組み合わせだと、誰か1人が交換しただけで、島のアーススプライト全体の上限に届いてしまいます。1人1回ずつにするには、「全体のカウントに追加」を「いいえ」にします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

trade_refresh_device := class(creative_device):

    @editable
    Sprite:earth_sprite_device = earth_sprite_device{}

    @editable
    RefreshMessage:hud_message_device = hud_message_device{}

    @editable
    RefreshSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(RefreshSeconds)
            # 全員の交換回数がここで戻る
            Sprite.Enable()
            RefreshMessage.Show()
```

`Enable`は、有効にするのと同時に、数えていた交換の回数をすべて戻します。すでに有効なときに、回数を戻すために呼ぶこともできます。1人だけ戻したい場合は`EnableTradingForPlayer(Agent)`を使います。

### 受け取るだけにする
`DisableItemGranting`を呼ぶと、武器は受け取りますが、何も返さなくなります。「武器を10本捧げると扉が開く」のような仕掛けは、これと`WeaponConsumedEvent`で作れます。この場合は「取引上限」を0（上限なし）にしておきます。1のままだと、1本しか受け取りません。

## 動きと注意点
- 武器を渡してからアイテムが出るまでに、デフォルトで10秒かかります（「付与タイマー」（*Grant Timer*））。渡した時点で届くのが`WeaponConsumedEvent`、時間が来たときに届くのが`GrantTimerCompletedEvent`です。
- `Hide`は見えなくする関数です。使わせたくないときは`Disable`を呼びます。

## 宣言
```verse
# Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
earth_sprite_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device, and resets all trade counts the Sprite is tracking.
    Enable<override>():void = external {}

    # Disable the device.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when a player gives the Earth Sprite a weapon.
    # Sends the triggering `agent`.
    WeaponConsumedEvent<public>:listenable(agent) = external {}

    # Triggers when the grant timer has completed.
    # Sends the triggering `agent`.
    GrantTimerCompletedEvent<public>:listenable(?agent) = external {}

    # Enable the device's ability to grant items.
    EnableItemGranting<public>():void = external {}

    # Disable the device's ability to grant items. Can still interact and consume weapons.
    DisableItemGranting<public>():void = external {}

    # Makes the Earth Sprite invisible.
    Hide<public>():void = external {}

    # Makes the Earth Sprite visible.
    Show<public>():void = external {}

    # Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
    EnableTradingForPlayer<public>(Agent:agent):void = external {}

    # Prevents the `agent` from trading.
    DisableTradingForPlayer<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `WeaponConsumedEvent` | `listenable(agent)` | 武器を渡した人を渡す。 |
| `GrantTimerCompletedEvent` | `listenable(?agent)` | アイテムを出す時間が来たときに届く。きっかけの人がいれば渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にして、全員の交換回数を戻す。 |
| `Disable` | 無効にする。 |
| `IsEnabled` | 有効なら成功する。 |
| `EnableItemGranting` | 交換でアイテムを返すようにする。 |
| `DisableItemGranting` | アイテムを返さないようにする。武器は受け取る。 |
| `Hide` | 見えなくする。 |
| `Show` | 見えるようにする。 |
| `EnableTradingForPlayer` | 渡した人が交換できるようにし、回数を戻す。 |
| `DisableTradingForPlayer` | 渡した人が交換できないようにする。 |
