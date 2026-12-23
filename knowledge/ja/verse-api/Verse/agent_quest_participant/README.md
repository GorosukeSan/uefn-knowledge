# agent_quest_participant

> 要約: `agent` に裏付けられたクエスト参加者（`quest_participant` を継承）。`Agent` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# A quest participant backed by an agent.
agent_quest_participant<native><public> := class(quest_participant):
    # The agent this participant represents.
    Agent<native><public>:agent
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Agent` | `Agent<native><public>:agent` | The agent this participant represents. |
