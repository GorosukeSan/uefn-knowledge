# possessable_component

> 要約: エージェントが憑依できるエンティティを示すコンポーネント。`Agent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Marks an entity that can be possessed by an agent.
possessable_component<native><public> := class<final_super><epic_internal>(component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Agent` | `var<private> Agent<native><final><public>:?agent = external {}` | Which agent is this entity currently possessed by. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnEndSimulation](OnEndSimulation.md) |  |
