# accolades_device

> 要約: 島でのインタラクションに応じてプレイヤーがバトルパスXPを得られるようにするデバイス。アコレードは達成するとXPがもらえる実績。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to set up islands so players will earn Battle Pass XP when they interact with your island. Accolades are achievements or accomplishments that players can complete to earn XP.
accolades_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when testing the accolade to make sure it is awarded as expected. Only signals within unpublished island environments.
    # Sends the `agent` receiving the achievement.
    TestAwardEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Awards the XP to `agent`.
    Award<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TestAwardEvent` | `TestAwardEvent<public>:listenable(agent) = external {}` | accolade が想定どおりに授与されるかをテストしたときに通知する。未公開の island 環境内でのみ通知する。achievement を受け取る `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Award` | `Agent` にXPを付与する。 |
