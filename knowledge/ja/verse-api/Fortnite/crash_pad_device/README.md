# crash_pad_device

> 要約: プレイヤーを跳ね上げ、落下ダメージから守るクラッシュパッドを置くデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to place a crash pad that can bounce players and protect them from fall damage.
crash_pad_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `LaunchedEvent` | `LaunchedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` is launched by this device. Sends the launched `agent`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
