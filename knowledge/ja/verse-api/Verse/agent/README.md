# agent

> 要約: ゲームに参加する者（player や NPC）。entity の子クラス。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
agent<native><public> := class<unique><epic_internal>(entity):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetPossessedEntities](GetPossessedEntities.md)（拡張） | All entities possessed by this agent. |
| [IsEntityPossessed](IsEntityPossessed.md)（拡張） | Checks if an entity is possessed. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーを agent として見たときの entity としての様子（シーン・親・子・component の数）` → `isPlayer=true inScene=true parentIsSim=false children=1 components=4`
