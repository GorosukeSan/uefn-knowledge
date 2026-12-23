# npc_actions_component.NavigateTo

> 要約: 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`result(navigation_action_success_type, navigation_action_error_type)`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Navigate toward the specified navigation target.
NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

navigateto_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        MoveNpc(Entity)

    MoveNpc(Npc:entity)<suspends>:void =
        if (Actions := Npc.GetComponent[npc_actions_component]):
            Target := MakeNavigationTarget(vector3{Left := 0.0, Up := 0.0, Forward := 1000.0})
            Result := Actions.NavigateTo(Target, ?MovementType := movement_types.Running, ?ReachRadius := 100.0)
            if (Result.GetSuccess[]):
                Print("目的地に着いた")
            else:
                Print("たどり着けなかった")
```
