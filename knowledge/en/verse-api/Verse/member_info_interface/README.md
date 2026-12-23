# member_info_interface

> Summary: Interface that defines a class as being usable as member info in an agent group
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/AgentGroup`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as being usable as member info in an agent group
member_info_interface<native><public> := interface:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Example
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

squad_info := class(member_info_interface):
    var Kills:int = 0
    Leader:logic = false

MakeSquad():agent_group(squad_info) = agent_group(squad_info){}
```
