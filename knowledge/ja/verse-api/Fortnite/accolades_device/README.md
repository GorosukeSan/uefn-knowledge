# accolades_device

> 要約: 島で遊んだ人に、バトルパスのXPを渡すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ラウンドを最後まで遊んだ、ボスを倒したといった節目に、島の中の点とは別のごほうびを渡したいときに使います。XPの量や出せる条件はエディタで決め、Verseから決めるのは「いつ、誰に」だけです。

## 使い方
`Award(Agent)`に、きっかけになった人を渡します。次の例は、ゴールした人に1回だけ渡します。

その人だけに渡すには、エディタの「起動したプレイヤーのみ」（*Triggering Player Only*）をオンのままにしておきます。置いたばかりのデバイスではオンです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_accolade_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    # ゴールだけに使う 1 台。「起動したプレイヤーのみ」はオン
    @editable
    Accolade:accolades_device = accolades_device{}

    OnBegin<override>()<suspends>:void =
        var Awarded:[]agent = array{}
        loop:
            MaybeAgent := Goal.TriggeredEvent.Await()
            if (Agent := MaybeAgent?, not Awarded.Find[Agent]):
                set Awarded += array{Agent}
                Accolade.Award(Agent)
```

渡した人を覚えておくのは、同じ行動で何度も出さないためです。XPは公開後にEpicの側で量が調整されるので、1つのデバイスを1つの行動だけに使い、出しすぎないことが大事です。頻度の目安は[アコレードの設計](../../../uefn/04_Gameplay_Platform/AccoladesDevice.md)にまとめています。

`TestAwardEvent`は、正しく渡せているかを編集中に確かめるためのイベントです。未公開の島でしか届かないので、ゲームの進行には使えません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TestAwardEvent` | `listenable(agent)` | テストで渡したときに届く（未公開の島だけ）。受け取った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Award` | 渡した人をきっかけとしてXPを渡す。その人だけにするかはエディタで決める。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [アコレード（XP）デバイスの設計](../../../uefn/04_Gameplay_Platform/AccoladesDevice.md)
