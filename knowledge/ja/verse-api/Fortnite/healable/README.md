# healable

> 要約: 回復できる物に共通のインターフェースです。`fort_character`の体力を`Heal`で戻します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
回復ゾーン、チェックポイントでの全回復、倒したときのごほうびなどに使います。何分のいくつまで戻すかを決めたいときは、足し算の`Heal`より[healthful](../healthful/README.md)の`SetHealth`が向いています。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェックポイントに着いた人の体力とシールドを満タンにする
checkpoint_heal_device := class(creative_device):
    @editable
    Checkpoint:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Checkpoint.AgentEntersEvent.Subscribe(Refill)

    Refill(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Character.Heal(Character.GetMaxHealth())
            Character.SetShield(Character.GetMaxShield())
```

## 動きと注意点
`Heal`で戻るのは体力だけで、余った分がシールドへ回ることはありません（v44.00）。シールドも戻すなら、例のように[shieldable](../shieldable/README.md)の`SetShield`を足します。

`HealedEvent`は、体力が満タンで増えなかったときにも届きました（v44.00）。「実際に増えたか」で演出を変えるなら、前後の`GetHealth()`を比べてください。

## 宣言
```verse
# Implemented by Fortnite objects that can be healed.
healable<native><public> := interface<epic_internal>:
    # Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing.
    # Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
    Heal<public>(Amount:float):void

    # Cause `Args.Amount` damage to the `damageable` object. Setting `Amount` to less than 0 will cause no damage.
    Heal<public>(Args:healing_args):void

    # Signaled when healing is applied to the `healable` object.
    HealedEvent<public>():listenable(healing_result)
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Heal` | 回復します。`float`だけ渡すと匿名、[healing_args](../healing_args/README.md)を渡すと誰が回復させたかが残ります。 |
| `HealedEvent` | 回復すると[healing_result](../healing_result/README.md)が届きます。 |
