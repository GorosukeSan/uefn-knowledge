# rng_device

> 要約: 最小値と最大値の間で乱数を生成するデバイス。生成値が勝利値以上なら `WinEvent`、未満なら `LoseEvent` を発する。最大値・最小値が出たときのイベントもある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `WinEvent` | `WinEvent<public>:listenable(tuple()) = external {}` | 生成された数値が *Winning Value* 以上だったときに通知する。 |
| `LoseEvent` | `LoseEvent<public>:listenable(tuple()) = external {}` | 生成された数値が *Winning Value* 未満だったときに通知する。 |
| `RolledMaxEvent` | `RolledMaxEvent<public>:listenable(tuple()) = external {}` | 生成された数値が最大値だったときに通知する。 |
| `RolledMinEvent` | `RolledMinEvent<public>:listenable(tuple()) = external {}` | 生成された数値が最小値だったときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Activate](Activate.md) | *Value Limit 1* と *Value Limit 2* の間で乱数を生成する。*Winning Value* 以上なら `WinEvent`、未満なら `LoseEvent`、最小値なら `RolledMinEvent`、最大値なら `RolledMaxEvent` が発火し、`Agent` はロールイベントのインスティゲーターとして使われる。 |
| [Cancel](Cancel.md) | 進行中の数値生成をキャンセルする。 |
