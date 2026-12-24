# post_process_device

> 要約: 画面の色味やぼかしなどの効果を、プレイヤーごとに、なめらかに付けたり消したりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
毒の沼で画面を緑にする、瀕死の人だけ白黒にする、といった演出に使います。レベルに置くポストプロセスボリュームは、場所に入ったカメラに効きます。こちらは場所に関係なく、コードで選んだ人に効かせられます。

効果の中身と強さ、付くまでの時間は、詳細パネルで決めます。Verseから数値は変えられません。

## 使い方
毒の沼にいる間だけ、その人の画面に効果をかけます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

poison_swamp_device := class(creative_device):

    @editable
    Swamp:volume_device = volume_device{}

    @editable
    PoisonScreen:post_process_device = post_process_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Swamp.AgentEntersEvent.Subscribe(OnEntered)
            Swamp.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        PoisonScreen.BlendIn(Agent)

    OnExited(Agent:agent):void =
        PoisonScreen.BlendOut(Agent)
```

置いたままの設定では、`BlendIn`を呼んでも画面は変わりません。詳細パネルで次の項目を決めておきます。

| 設定 | デフォルト | 例での値 |
| --- | --- | --- |
| 「ポストプロセスエフェクト」（*Post Process Effect*） | なし | 使いたい効果 |
| 「開始時の強度」（*Starting Strength*） | 1.0 | 0。沼に入る前から効果が見えないようにする |
| 「ブレンドイン強度」（*Blend In Strength*） | 0.0 | 1.0。`BlendIn`が向かう強さ |
| 「ブレンドインの長さ」（*Blend In Duration*）と「ブレンドアウトの長さ」（*Blend Out Duration*） | 0.0 | 0.5など。0だと一瞬で切り替わる |

`BlendIn`は設定した強さまで、`BlendOut`は0まで、少しずつ変えます。`Reset`は途中の変化をやめて、始めの強さに戻す関数です。場面を切り替えるときのように、すぐに元の状態へ戻したい所で使います。

全員に同じ効果をかけるなら、`BlendInForAll`と`BlendOutForAll`です。

### 付き終わるのを待つ
`BlendIn(Agent)`が終わると`BlendingInCompleteEvent`が届くので、「真っ黒になってからテレポートする」といった順番を作れます。

ただし、`BlendInForAll`と`BlendOutForAll`では、3秒待っても完了のイベントは届きませんでした（v44.00、元の設定）。全員にかけるときにイベントを待つと、そこで止まる可能性があります。待つ秒数を決めて`Sleep`するか、1人ずつ`BlendIn(Agent)`を呼びます。

## 動きと注意点
- `Enable`・`Disable`も、人を渡すとその人だけ、渡さないと全員に効きます。
- 完了のイベントが渡すのは`?agent`です。`?`で取り出して、待っている人の分かを確かめてから次へ進みます。

## 宣言
```verse
# Used to apply Post Process Effects to players through the creative device rather than a Post Process Volume.
post_process_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a blend in event has finished. Sends the `agent` that used this device.
    BlendingInCompleteEvent<public>:listenable(?agent) = external {}

    # Signaled when a blend out event has finished. Sends the `agent` that used this device.
    BlendingOutCompleteEvent<public>:listenable(?agent) = external {}

    # Enables this device only for the instigating `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device for all players.
    Enable<public>():void = external {}

    # Disables this device only for the instigating `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device for all players.
    Disable<public>():void = external {}

    # Starts blending in the post process effect to the set strength only for the instigating `Agent`.
    BlendIn<public>(Agent:agent):void = external {}

    # Starts blending in the post process effect to the set strength for all players.
    BlendInForAll<public>():void = external {}

    # Starts blending out the post process effect to 0 strength only for the instigating `Agent`.
    BlendOut<public>(Agent:agent):void = external {}

    # Starts blending out the post process effect to 0 strength for all players.
    BlendOutForAll<public>():void = external {}

    # Resets to the starting strength, ending any ongoing blending only for the instigating `Agent`.
    (/Fortnite.com/Devices/post_process_device:)Reset<public>(Agent:agent):void = external {}

    # Resets to the starting strength, ending any ongoing blending for all players.
    ResetForAll<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BlendingInCompleteEvent` | `listenable(?agent)` | 効果が付き終わったときに届く。 |
| `BlendingOutCompleteEvent` | `listenable(?agent)` | 効果が消え終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。`Agent`を渡すと、その人だけ。 |
| `Disable` | 無効にする。`Agent`を渡すと、その人だけ。 |
| `BlendIn` | 渡した人の効果を、設定した強さまで少しずつ付ける。 |
| `BlendInForAll` | 全員の効果を、設定した強さまで少しずつ付ける。 |
| `BlendOut` | 渡した人の効果を、少しずつ消す。 |
| `BlendOutForAll` | 全員の効果を、少しずつ消す。 |
| `Reset` | 渡した人の変化をやめて、始めの強さに戻す。 |
| `ResetForAll` | 全員の変化をやめて、始めの強さに戻す。 |

## 関連
- [ポストプロセスと画面効果](../../../uefn/03_UI_Presentation/PostProcessAndScreenEffects.md)
