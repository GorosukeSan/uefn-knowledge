# carryable_spawner_agent_impact_result

> 要約: 持ち運べる物が人に当たったときの、当たった人・投げた人・ダメージの組です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[carryable_spawner_device](../carryable_spawner_device/README.md)の`AgentCollideEvent`で届きます。ダメージが0の設定でも届くので、ドッジボールのように「当てたら得点」というルールが作れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 投げた物を相手に直接当てたら得点
dodgeball_score_device := class(creative_device):
    @editable
    Ball:carryable_spawner_device = carryable_spawner_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        Ball.AgentCollideEvent.Subscribe(OnHit)

    OnHit(Result:carryable_spawner_agent_impact_result):void =
        if:
            Result.ImpactedFromThrow?
            Thrower := Result.Source?
            Target := Result.Target?
            Thrower <> Target
        then:
            ScoreManager.Activate(Thrower)
```

転がって触れただけの当たりを除くには、`ImpactedFromThrow`を見ます。投げた人がいないときの`Source`は、その物を出現させた人です。

## 宣言
```verse
# Payload of `device_event_carryable_spawner_agent_impact`.
carryable_spawner_agent_impact_result<native><public> := struct<epic_internal>:
    # Agent impacted by the carryable.
    Target<native><public>:?agent

    # The agent responsible for the impact. Either the thrower, or if none exists, the agent who instigated the carryable to spawn.
    Source<native><public>:?agent

    # Damage applied by the impact.
    Damage<native><public>:float

    # Whether the impact was a direct result of being thrown (as opposed to an indirect hit from bouncing or rolling).
    ImpactedFromThrow<native><public>:logic
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Target` | `?agent` | 当たった人。 |
| `Source` | `?agent` | 投げた人。いなければ、出現させた人。 |
| `Damage` | `float` | 与えたダメージ。 |
| `ImpactedFromThrow` | `logic` | 投げて直接当たったなら`true`。跳ね返りや転がりは`false`。 |
