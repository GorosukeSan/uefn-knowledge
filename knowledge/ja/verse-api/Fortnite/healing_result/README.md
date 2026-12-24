# healing_result

> 要約: 回復したときに届く、「誰が、誰を、どれだけ」の結果です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
[healable](../healable/README.md)の`HealedEvent`と、[shieldable](../shieldable/README.md)の`HealedShieldEvent`で届きます。回復した数字を頭の上に出したり、回復させた人へ点を入れたりできます。

```verse
OnHealed(Result:healing_result):void =
    if:
        Healer := Result.Instigator?.GetInstigatorAgent[]
    then:
        ScoreManager.Activate(Healer)
```

`Instigator`と`Source`は、コードから量だけで回復させたときなどに`false`になります。[damage_result](../damage_result/README.md)と同じ形なので、受け取り方もそろえられます。

## 宣言
```verse
# Results for healing events on Fortnite objects.
healing_result<native><public> := struct<epic_internal>:
    # Object that was healed.
    Target<native><public>:healable

    # Amount of healing applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Target` | `healable` | 回復した相手。 |
| `Amount` | `float` | 回復の量。 |
| `Instigator` | `?game_action_instigator` | 回復させた人。分からなければ`false`。 |
| `Source` | `?game_action_causer` | 回復させた物。分からなければ`false`。 |
