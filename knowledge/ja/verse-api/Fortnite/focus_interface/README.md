# focus_interface

> 要約: フォーカス用のインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
focus_interface<public> := interface<epic_internal>:
    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified location. Will never complete unless interrupted.
    MaintainFocus<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<suspends>:void

    @deprecated {Message := "Use `npc_actions_component.Focus` instead."}
    # Look At specified Agent. Will never complete unless interrupted.
    MaintainFocus<public>(Agent:agent)<suspends>:void
```

- `@deprecated {Message := "Use `npc_actions_component` instead."}`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MaintainFocus](MaintainFocus.md) | Look At specified location. Will never complete unless interrupted. |

## 注意点
- 非推奨: `npc_actions_component` を使う。
