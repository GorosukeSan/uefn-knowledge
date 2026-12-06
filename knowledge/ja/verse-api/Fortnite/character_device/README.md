# character_device

> 要約: 1体のインタラクティブなマネキンを設定し、キャラクターや服装を表示したりエモートを実行させたりするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` interacts with this device. Sends the `agent` that interacted with this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Show](Show.md) | Shows this device. |
| [Hide](Hide.md) | Hides this device. |
| [PlayEmote](PlayEmote.md) | Plays an emote on the character created by this device. |
