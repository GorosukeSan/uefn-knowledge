# character_device

> 要約: 1体のインタラクティブなマネキンを設定し、キャラクターや服装を表示したりエモートを実行させたりするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
    # Signaled when an `agent` interacts with this device.
    # Sends the `agent` that interacted with this device.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device.
    Show<public>():void = external {}

    # Hides this device.
    Hide<public>():void = external {}

    # Plays an emote on the character created by this device.
    PlayEmote<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | `agent` がこの device を操作したときに通知する。この device を操作した `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Show` | このデバイスを表示する。 |
| `Hide` | このデバイスを隠す。 |
| `PlayEmote` | このデバイスが作ったキャラクターにエモートを再生させる。 |

## 注意点
- 公式ドキュメントでは、キャラクターを操作できるのは Interact Type が Send Event Only のときだけ（既定は Do Not Interact）。このときだけ Interaction Text（150 文字まで）と Interact Time が出る。`InteractedWithEvent` を使うなら、先に Interact Type を Send Event Only にする。
