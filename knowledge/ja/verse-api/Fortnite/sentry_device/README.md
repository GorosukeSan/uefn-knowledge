# sentry_device

> 要約: 置いた場所を守り、近づいたプレイヤーを攻撃するボットを出すデバイスです。チームや警戒の状態をVerseから変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
入口の見張りや、ハッキングして味方にできる砲台のような仕掛けに使います。歩き回って探す敵にするなら[guard_spawner_device](../guard_spawner_device/README.md)です（[敵を出すデバイスの選び方](../creature_spawner_device/README.md)）。

## 使い方
次の例は、端末を長押しすると、20秒だけ自分のチームの味方になるセントリーです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sentry_hack_device := class(creative_device):

    @editable
    Terminal:button_device = button_device{}

    @editable
    Sentry:sentry_device = sentry_device{}

    @editable
    HoldSeconds:float = 3.0

    @editable
    AllySeconds:float = 20.0

    OnBegin<override>()<suspends>:void =
        Terminal.SetInteractionTime(HoldSeconds)
        loop:
            Hacker := Terminal.InteractedWithEvent.Await()
            Terminal.Disable()
            Sentry.JoinTeam(Hacker)
            Sleep(AllySeconds)
            Sentry.ResetTeam()
            Terminal.Enable()
```

`JoinTeam`は、渡した人と同じチームに入れる関数です。元のチームへ戻すには`ResetTeam`を呼びます。元のチームを自分で控えておく必要はありません。

### 見逃す、追わせる
ステルスの場面では、次の3つを組み合わせます。

- `Pacify`: 攻撃しない状態にします。開始前のムービー中などに使います。
- `EnableAlert`: 警戒できる状態に戻します。`Pacify`で止めたセントリーを、また動かすときに呼びます。
- `Target(Agent)`: 狙う相手を決めます。セントリーと同じチームの人は狙いません。

### 状態の変化を受け取る
見つかると`AlertedEvent`、攻撃されると`AttackingEvent`で、その相手が届きます。警戒が解けたときの`ExitsAlertEvent`は、人を渡しません。

## 動きと注意点
- `EliminatedEvent`は倒した人を渡しますが、人以外が倒したときは`false`です。
- `EntersAlertCooldownEvent`は、狙う相手をすべて見失い、警戒のクールダウンに入ったときに届きます。digestのコメントには「警戒状態に入ったとき」とありますが、見つかった合図ではありません。見つかった合図には、相手も分かる`AlertedEvent`を使います。
- デフォルトでは、倒されても1秒後に復活します（「タイマーに合わせてリスポーンする」（*Respawn on a Timer*））。「倒したら先へ進める」という場面や、`DestroySentry`で片付けたい場面では、オフにしておきます。

## 宣言
```verse
# Generates an AI bot that spawns in a location and usually attacks players when they come in range.
sentry_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the sentry is alerted to an `agent`.
    # Sends the `agent` who alerted the sentry.
    AlertedEvent<public>:listenable(agent) = external {}

    # Signaled when the sentry exists the alert state.
    ExitsAlertEvent<public>:listenable(tuple()) = external {}

    # Signaled when the sentry enters the alert state.
    EntersAlertCooldownEvent<public>:listenable(tuple()) = external {}

    # Signaled when a sentry attacks an `agent`.
    # Sends the `agent` who is being attacked.
    AttackingEvent<public>:listenable(agent) = external {}

    # Signaled when a sentry is eliminated.
    # Sends the `agent` that eliminated the sentry. If the sentry was eliminated by a non-agent then `false` is returned.
    EliminatedEvent<public>:listenable(?agent) = external {}

    # Signaled when the sentry eliminates a creature.
    EliminatingACreatureEvent<public>:listenable(tuple()) = external {}

    # Signaled when a sentry eliminates an `agent`.
    # Sends the `agent` who was eliminated by the sentry.
    EliminatingAgentEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the sentry.
    Spawn<public>():void = external {}

    # Destroys the current sentry.
    DestroySentry<public>():void = external {}

    # Sets the sentry to the same team `Agent` is on.
    JoinTeam<public>(Agent:agent):void = external {}

    # Resets the sentry to the original team designated in the device options.
    ResetTeam<public>():void = external {}

    # Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
    Pacify<public>():void = external {}

    # Puts the sentry into the alert state.
    EnableAlert<public>():void = external {}

    # Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
    Target<public>(Agent:agent):void = external {}

    # Resets the alert state.
    ResetAlertCooldown<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AlertedEvent` | `listenable(agent)` | セントリーに見つかった人を渡す。 |
| `ExitsAlertEvent` | `listenable(tuple())` | 警戒が解けたときに届く。 |
| `EntersAlertCooldownEvent` | `listenable(tuple())` | 狙う相手をすべて見失ったときに届く。 |
| `AttackingEvent` | `listenable(agent)` | 攻撃されている人を渡す。 |
| `EliminatedEvent` | `listenable(?agent)` | セントリーを倒した人を渡す。人以外なら`false`。 |
| `EliminatingACreatureEvent` | `listenable(tuple())` | セントリーがクリーチャーを倒したときに届く。 |
| `EliminatingAgentEvent` | `listenable(agent)` | セントリーに倒された人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Spawn` | セントリーを出す。 |
| `DestroySentry` | 今いるセントリーを壊す。 |
| `JoinTeam` | 渡した人と同じチームにする。 |
| `ResetTeam` | 設定で決めた元のチームに戻す。 |
| `Pacify` | 攻撃しない状態にする。 |
| `EnableAlert` | 警戒できる状態に戻す。`Pacify`を解くときに使う。 |
| `Target` | 狙う相手を決める。同じチームの人は狙わない。 |
| `ResetAlertCooldown` | 警戒の状態をリセットする。 |
