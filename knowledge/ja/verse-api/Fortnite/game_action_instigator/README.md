# game_action_instigator

> 要約: ダメージや回復を起こした本人を表します。[damage_result](../damage_result/README.md)などで届くので、`agent`にしてから使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使い方
次の例は、受けたダメージのうち、だれかが与えた分だけをスコアに足します。`OnDamaged`は、キャラクターの`DamagedEvent()`にサブスクライブして使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

damage_score := class:
    var Scores:[agent]float = map{}

    OnDamaged(Result:damage_result):void =
        if:
            Attacker := Result.Instigator?.GetInstigatorAgent[]
            Total := (Scores[Attacker] or 0.0) + Result.Amount
            set Scores[Attacker] = Total
```

落下のように、与えた人がいないダメージでは`Instigator`が`false`です。`?`で中身を取り出せたときだけ足せば、自然に除かれます。自分で自分に与えた分は残ります。除き方は[damage_result](../damage_result/README.md)の例にあります。

## 動きと注意点
自分のコードからダメージを与えるときも、`Agent.GetInstigator()`を[damage_args](../damage_args/README.md)の`Instigator`に入れておくと、その人が与えたダメージとして扱われます。

## 宣言
```verse
# Implemented by Fortnite objects that initiate game actions, such as damage and heal. For example, player or agents.
# Event listeners often use `game_action_instigators` to calculate player damage scores.
game_action_instigator<native><public> := interface<epic_internal>:
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetInstigatorAgent`（拡張） | 起こした人を`agent`で返す。`agent`でなければ失敗する |
| `GetInstigator`（拡張） | `agent`から取り出す |

## 関連
- [damage_result](../damage_result/README.md)
- [damage_args](../damage_args/README.md)
- [healing_result](../healing_result/README.md)
- [damageable](../damageable/README.md)
