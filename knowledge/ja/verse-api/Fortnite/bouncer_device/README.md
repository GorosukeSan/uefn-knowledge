# bouncer_device

> 要約: 触れた人や乗り物を空中へ跳ね上げるデバイスです。跳ねた人をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
トランポリンやジャンプ台に使います。人や乗り物を動かすデバイスはいくつかあるので、動かし方で選びます。

| 動かし方 | 使うデバイス |
| --- | --- |
| 触れたら跳ね上げる。跳ねた人も知りたい | `bouncer_device` |
| コードから作動させて、上へ押し上げる | [air_vent_device](../air_vent_device/README.md) |
| リングを通ったら加速し、ニトロを与える | [nitro_hoop_device](../nitro_hoop_device/README.md) |
| 線に沿って滑らせる | [grind_rail_device](../grind_rail_device/README.md) |
| 離れた場所へ移す | [teleporter_device](../teleporter_device/README.md) |

## 使い方
跳ねるだけなら、置いて設定すれば動きます。Verseが要るのは、跳ねたことを得点や報酬につなげるときです。次の例は、10回跳ねた人にごほうびを渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bounce_challenge_device := class(creative_device):

    @editable
    Bouncer:bouncer_device = bouncer_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    GoalCount:int = 10

    var BounceCounts:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := Bouncer.BouncedEvent.Await()
            # 運転手のいない乗り物などは数えない
            if (Agent := MaybeAgent?):
                CountBounce(Agent)

    CountBounce(Agent:agent):void =
        Count := (BounceCounts[Agent] or 0) + 1
        if (set BounceCounts[Agent] = Count) {}
        # ちょうど 10 回目だけ渡すので、11 回目以降に重ねて渡さない
        if (Count = GoalCount):
            RewardGranter.GrantItem(Agent)
```

`BouncedEvent`が渡すのは`?agent`です。乗り物なら運転している人、弾なら撃った人が入り、運転手のいない乗り物などでは空になります。人に何かを渡す処理は、例のように`MaybeAgent?`で取り出してから書きます。

回数を人ごとに分けているのは、イベントが「誰かが跳ねた」としか言わないためです。一つの`int`で数えると、全員の合計になります。

### 回復もさせるとき
「プレイヤーを回復させる」（*Heals Player*）で回復の効果を付けたバウンサーでは、効き始めに`HealStartEvent`、終わりに`HealStopEvent`が届きます。「回復中」の表示を出すなら、この2つで出し入れします。

## 動きと注意点
- `BouncedEvent`が届くのは、「『跳ねた時』のトリガー」（*On Bounced Trigger*）の条件に合ったときだけです。デフォルトは「プレイヤーのみ」（*Players Only*）です。乗り物や物が跳ねたことも受けるなら、「跳ねたもの全て」（*All Bounced*）に変えます。
- `Disable`を呼ぶと、跳ねなくなるのと一緒に、見た目と音の効果も止まります。

## 宣言
```verse
# Used to create a bouncer that can launch players, vehicles, and more into the air with optional effects.
bouncer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the condition in the *On Bounced Trigger* option is met and someone or something is launched.
    #  * Sends the `agent` that bounced. If a vehicle bounced, sends the driver. If a projectile bounced, sends its instigator.
    #  * Sends `false` if something else bounced, including a vehicle with no driver
    BouncedEvent<public>:listenable(?agent) = external {}

    # Signaled when the heal effect starts for an `agent`.
    HealStartEvent<public>:listenable(agent) = external {}

    # Signaled when the heal effect stops for an `agent`.
    HealStopEvent<public>:listenable(agent) = external {}

    # Enables bouncing on this device, as well as any visual and audio effects.
    Enable<public>():void = external {}

    # Disables bouncing on this device, as well as any visual and audio effects.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BouncedEvent` | `listenable(?agent)` | 設定の条件に合って打ち上げたときに届く。跳ねた人を渡し、人がいなければ空。 |
| `HealStartEvent` | `listenable(agent)` | 回復の効果が始まった人を渡す。 |
| `HealStopEvent` | `listenable(agent)` | 回復の効果が終わった人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 跳ねるようにし、見た目と音の効果も出す。 |
| `Disable` | 跳ねないようにし、見た目と音の効果も止める。 |
