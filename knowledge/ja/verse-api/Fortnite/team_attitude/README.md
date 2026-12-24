# team_attitude

> 要約: チームどうし、または2人の間柄です。味方、中立、敵のどれかになります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Teams`

## 使い方
[fort_team_collection](../fort_team_collection/README.md)の`GetTeamAttitude[]`で調べます。次の例は、2人が敵どうしのときだけ成功します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

IsEnemy(Playspace:fort_playspace, A:agent, B:agent)<transacts><decides>:void =
    Playspace.GetTeamCollection().GetTeamAttitude[A, B] = team_attitude.Hostile
```

チームの番号を比べるより、こちらのほうが確実です。中立のチームがある島でも、敵だけを選べます。

## 動きと注意点
NPCが気付いた相手については、[npc_target_info](../npc_target_info/README.md)の`Attitude`にも入っています。

## 宣言
```verse
# A generic set of team attitudes. Use this enum to model relationship behavior between your experience's agents/teams.
team_attitude<native><public> := enum:
    # Agents/teams are friends. In Fortnite games two `agent`s on the same `team` are `friendly`.
    Friendly
    # Agents/teams are neutral. In Fortnite games items and AI not belonging to a `friendly` or `hostile` team are `neutral`.
    Neutral
    # Agents/teams are hostile. In fortnite games two `agent`s on opposing `team`s are `hostile`.
    Hostile
```

## 値
| 値 | 意味 |
| --- | --- |
| `Friendly` | 味方 |
| `Neutral` | 中立 |
| `Hostile` | 敵 |

## 関連
- [fort_team_collection](../fort_team_collection/README.md)
- [npc_target_info](../npc_target_info/README.md)
