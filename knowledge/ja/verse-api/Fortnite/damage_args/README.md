# damage_args
> 要約: `Damage`に「誰が、何で、どれだけ」をまとめて渡すための構造体です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
量だけなら`Character.Damage(20.0)`で足ります。ただし、それだと与えた人の記録が残りません。罠や自作の武器で倒した人に点を付けるなら、こちらで渡します。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

# 自分の罠のダメージだと見分けるための目印
spike_trap_source := class<castable>(game_action_causer){}

HitBySpike(Victim:fort_character, TrapOwner:agent):void =
    Args := damage_args:
        Instigator := option{TrapOwner.GetInstigator()}
        Source := option{spike_trap_source{}}
        Amount := 20.0
    Victim.Damage(Args)
```

`Instigator`には`agent`をそのまま入れられないので、`GetInstigator()`で変えます。`Source`は、ダメージの出どころを見分けるための物です。`game_action_causer`を継承した空のクラスを1つ作っておくと、受ける側は[damage_result](../damage_result/README.md)の`Source`をキャストして「自分の罠だった」と分かります。

## 宣言
```verse
# Parameters for common damage functions on Fortnite objects.
damage_args<native><public> := struct:
    # Player, agent, etc. that instigated the damage to the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of damage to apply to the object.
    Amount<native><public>:float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Instigator` | `?game_action_instigator` | 与えた人。`Agent.GetInstigator()`で作る。 |
| `Source` | `?game_action_causer` | 与えた物（武器、乗り物、自作のクラス）。 |
| `Amount` | `float` | ダメージの量。 |

## 関連
- [damageable](../damageable/README.md)
- [体力の扱い（誰が・何でを渡す）](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
