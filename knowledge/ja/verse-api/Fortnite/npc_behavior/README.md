# npc_behavior

> 要約: カスタムの NPC 挙動を作るために継承する抽象クラス。キャラクター定義アセット内でキャラクターに指定できる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Inherit from this to create a custom NPC behavior.
# The npc_behavior can be defined for a character in a CharacterDefinition asset, or in a npc_spawner_device.
npc_behavior<native><public> := class<abstract>:
    # This function is called when the NPC is added to the simulation.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # This function is called when the NPC is removed from the simulation.
    OnEnd<native_callable><public>():void = external {}

    # Returns the agent associated with this behavior.
    GetAgent<native><public>()<transacts><decides>:agent

    # Returns the entity associated with this behavior.
    GetEntity<native><public>()<transacts><decides>:entity
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBegin](OnBegin.md) | This function is called when the NPC is added to the simulation. |
| [OnEnd](OnEnd.md) | This function is called when the NPC is removed from the simulation. |
| [GetAgent](GetAgent.md) | Returns the agent associated with this behavior. |
| [GetEntity](GetEntity.md) | Returns the entity associated with this behavior. |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md)（拡張） | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |
