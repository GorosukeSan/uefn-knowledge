# damage_result
> 要約: `DamagedEvent`で届く、1回分のダメージの内容です。受けた相手、量、与えた人、弱点に当たったかが分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使い方
与えた人が分かるときだけ、点を足す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

damage_score := class:
    var Points:[agent]float = map{}

    # 返り値は、要らなくなったら Cancel する
    Watch(Character:fort_character):cancelable =
        Character.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        if:
            Attacker := Result.Instigator?.GetInstigatorAgent[]
            Victim := fort_character[Result.Target].GetAgent[]
            Attacker <> Victim
            Current := Points[Attacker] or 0.0
            set Points[Attacker] = Current + Result.Amount
```

`Instigator`は、落下などの環境のダメージや、コードが量だけを渡したダメージでは`false`です。`GetInstigatorAgent[]`で`agent`に戻します。自分で自分を傷つけた分は、`Attacker <> Victim`で除きます。

## 宣言
```verse
# Results for damage events on Fortnite objects.
damage_result<native><public> := struct<epic_internal>:
    # Object that was damaged.
    Target<native><public>:damageable

    # Amount of damage applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated the damage to `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}

    # `true` if the damage hit a weakpoint, `false` otherwise.
    IsWeakpointDamage<native><public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Target` | `damageable` | ダメージを受けた物。 |
| `Amount` | `float` | ダメージの量。 |
| `Instigator` | `?game_action_instigator` | 与えた人。分からなければ`false`。 |
| `Source` | `?game_action_causer` | 与えた物。武器のほか、[damage_args](../damage_args/README.md)で渡した自作のクラスも入る。 |
| `IsWeakpointDamage` | `logic` | 弱点に当たったら`true`。 |

## 関連
- [damageable](../damageable/README.md)
