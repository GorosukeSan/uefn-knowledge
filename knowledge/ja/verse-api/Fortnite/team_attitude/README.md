# team_attitude

> 要約: チーム間の態度（関係）を表す汎用の列挙型。体験内のエージェントやチーム同士の関係を表現するのに使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Teams`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A generic set of team attitudes. Use this enum to model relationship behavior between your experience's agents/teams.
team_attitude<native><public> := enum:
```

## 値
```verse
Friendly  # Agents/teams are friends. In Fortnite games two `agent`s on the same `team` are `friendly`.
Neutral  # Agents/teams are neutral. In Fortnite games items and AI not belonging to a `friendly` or `hostile` team are `neutral`.
Hostile  # Agents/teams are hostile. In fortnite games two `agent`s on opposing `team`s are `hostile`.
```
