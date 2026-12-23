# member_info_interface

> 要約: エージェントグループでメンバー情報として使えることを示すインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as being usable as member info in an agent group
member_info_interface<native><public> := interface:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 例
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

squad_info := class(member_info_interface):
    var Kills:int = 0
    Leader:logic = false

MakeSquad():agent_group(squad_info) = agent_group(squad_info){}
```
