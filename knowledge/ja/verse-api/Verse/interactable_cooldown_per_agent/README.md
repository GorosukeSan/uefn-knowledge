# interactable_cooldown_per_agent

> 要約: [basic_interactable_component](../basic_interactable_component/README.md)に付ける、1人ごとのクールダウンです。成功した本人だけが、しばらく使えなくなります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
「1人10秒に1回」の補給箱や、1人に使い続けられると困る物に合います。待っている間も、ほかの人は使えます。全員を止めるなら[interactable_cooldown](../interactable_cooldown/README.md)です。両方を付けることもできます。

## 使い方
`basic_interactable_component`の`CooldownPerAgent`に入れます。残り時間は1人ずつ読み書きできるので、「敵を倒したらすぐにまた使える」といった効果も作れます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# CooldownPerAgent を設定した basic_interactable_component と同じ entity に付ける
supply_cooldown_component<public> := class<final_super>(component):
    # この人のクールダウンを終わらせる
    Reset<public>(Agent:agent):void =
        if (Cooldown := FindCooldown[]):
            Cooldown.SetRemainingDurationForAgent(Agent, 0.0)

    # 残り秒数。クールダウン中でなければ 0
    GetWaitSeconds<public>(Agent:agent)<transacts>:float =
        if (Cooldown := FindCooldown[]):
            Cooldown.GetRemainingDurationForAgent(Agent)
        else:
            0.0

    FindCooldown()<transacts><decides>:interactable_cooldown_per_agent =
        Entity.GetComponent[basic_interactable_component].CooldownPerAgent?
```

`Reset`は、まだ使ったことのない人に呼んでも問題ありません。

## 動きと注意点
- 4秒に設定して`Start[]`が成功すると、残りは直後に約3.9秒、1秒後に約2.9秒でした（v44.00）。
- `SetRemainingDurationForAgent`で2秒を入れると、その人の`CanInteract[]`は失敗します。0に戻すと、すぐに使えるようになります（v44.00）。
- どの`component`にも入れていない物に`SetRemainingDurationForAgent`を呼んでも、残りは0のままでした（v44.00）。先に`CooldownPerAgent`へ入れておきます。
- 本人が長押ししている途中でクールダウンを始めると、その長押しは取り消されます。
- `Duration`をあとから変えても、もう待っている人の残り時間は変わりません。
- 変数の`RemainingDuration`は非推奨です。`GetRemainingDurationForAgent`を使います。

## 宣言
```verse
# Used to set a cooldown per agent when interacted.
interactable_cooldown_per_agent<native><public> := class<concrete>:
    @editable
    # The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction.
    # This is only used if the duration is greater than 0.0. Modifying this does not affect the cooldown remaining for an agent already on cooldown.
    # This property gives other agents time to interact, when there is a limited number of Simultaneous Interactors.
    var Duration<native><public>:float = external {}

    @deprecated {Message := "Use `GetRemainingDurationForAgent` instead."}
    # Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent instead.
    var<private> RemainingDuration<native><public>:[agent]float = external {}

    # Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown.
    ExpiredEvent<native><public>:listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
    SetRemainingDurationForAgent<final><native><public>(Agent:agent, InRemainingDuration:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
    GetRemainingDurationForAgent<final><native><public>(Agent:agent)<transacts>:float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Duration` | `float` | 成功した本人が、次に使えるまでの秒数。0より大きいときだけ働く |
| `ExpiredEvent` | `listenable(agent)` | クールダウンが終わったときに届く。待っていた人を渡す |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetRemainingDurationForAgent` | その人の残り秒数を返す。クールダウン中でなければ0 |
| `SetRemainingDurationForAgent` | その人の残り秒数を設定する。`0.0`で解除 |
