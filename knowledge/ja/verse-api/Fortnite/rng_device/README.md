# rng_device

> 要約: 最小値と最大値の間で乱数を生成するデバイス。生成値が勝利値以上なら `WinEvent`、未満なら `LoseEvent` を発する。最大値・最小値が出たときのイベントもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated.
# * *Value Limit 1* is the minimum value for generation.
# * *Value Limit 2* is the maximum value for generation.
rng_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `WinEvent` | `WinEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number >= *Winning Value*. |
| `LoseEvent` | `LoseEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number < *Winning Value*. |
| `RolledMaxEvent` | `RolledMaxEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number = maximum. |
| `RolledMinEvent` | `RolledMinEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number = minimum. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Activate](Activate.md) | Randomly generate a number between *Value Limit 1* and *Value Limit 2*. * If the number is >= *Winning Value* then `WinE |
| [Cancel](Cancel.md) | Cancels the active number generation. |
