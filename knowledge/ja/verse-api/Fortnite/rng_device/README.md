# rng_device

> 要約: サイコロのように数を1つ選び、当たりか外れかを知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ルーレットやくじのように、数を振るところを見せたいときに使います。範囲は*Value Limit 1*と*Value Limit 2*、当たりの境目は*Winning Value*で、どれも詳細パネルで決めます。

出た数そのものは、Verseでは受け取れません（v44.10）。数が欲しいだけなら、`GetRandomInt`や`GetRandomFloat`の方が短く書けて、結果もすぐに出ます（[乱数の使い方](https://learn.gorosuke.net/verse-math/number/random/)）。

## 使い方
ボタンでくじを引き、当たりなら景品を渡す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lottery_device := class(creative_device):

    @editable
    DrawButton:button_device = button_device{}

    @editable
    Lottery:rng_device = rng_device{}

    @editable
    PrizeGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := DrawButton.InteractedWithEvent.Await()
            Lottery.Activate(Agent)
            IsWin := race:
                block:
                    Lottery.WinEvent.Await()
                    true
                block:
                    Lottery.LoseEvent.Await()
                    false
                block:
                    # 結果が届かないときの上限
                    Sleep(10.0)
                    # 遅れた結果が、次の人に届かないようにする
                    Lottery.Cancel()
                    false
            if (IsWin?):
                PrizeGranter.GrantItem(Agent)
```

デフォルトでは0から6までの数が出て、4以上なら当たりです。

結果は、`Activate`を呼んだ行では分かりません。後からイベントで届き、3秒より遅れることもあります（v44.00）。イベントは誰が引いたかを渡さないので、例のように1人ずつ順番に処理すると、相手を取り違えません。

### 最大と最小
いちばん大きい数なら`RolledMaxEvent`、いちばん小さい数なら`RolledMinEvent`も届きます。当たり・外れのイベントとは別に出るので、最小が出ると`LoseEvent`と`RolledMinEvent`の両方が届きます。「最小なら大外れ」を作るときは、外れの処理が重ならないようにします。

## 動きと注意点
- 数を振っている間に、続けて`Activate`を呼んでも、その回数分の結果は出ません。0.6秒おきに10回呼んだときに届いたのは2回でした（v44.00）。
- `Cancel`で取り消すと、結果のイベントは届きません。無効の間の`Activate`も同じです（v44.00）。`Await`で待つなら、例のように待つ時間に上限を付けます。

## 宣言
```verse
# Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated.
# * *Value Limit 1* is the minimum value for generation.
# * *Value Limit 2* is the maximum value for generation.
rng_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the generated number >= *Winning Value*.
    WinEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number < *Winning Value*.
    LoseEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = maximum.
    RolledMaxEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = minimum.
    RolledMinEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    #  * `Agent` is used as the Instigator of the roll event.
    Activate<public>(Agent:agent):void = external {}

    # Randomly roll a number within the configured min + max value range.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    Activate<public>():void = external {}

    # Cancels the active number generation.
    Cancel<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `WinEvent` | `listenable(tuple())` | 出た数が*Winning Value*以上のときに届く。 |
| `LoseEvent` | `listenable(tuple())` | 出た数が*Winning Value*より小さいときに届く。 |
| `RolledMaxEvent` | `listenable(tuple())` | いちばん大きい数が出たときに届く。 |
| `RolledMinEvent` | `listenable(tuple())` | いちばん小さい数が出たときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Activate` | 数を振る。`Agent`を渡すと、その人が振ったことになる。 |
| `Cancel` | 振っている途中で取り消す。 |

## 関連
- [乱数の使い方（learn.gorosuke.net）](https://learn.gorosuke.net/verse-math/number/random/)
