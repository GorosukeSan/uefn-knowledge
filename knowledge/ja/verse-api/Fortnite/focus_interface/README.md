# focus_interface

> 要約: NPCに、決めた場所や人のほうを向き続けさせるインターフェースです。非推奨なので、新しく書くときは`npc_actions_component`の`Focus`を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 置き換え方
`MaintainFocus(場所か人)`を、[npc_actions_component](../npc_actions_component/README.md)の`Focus(場所かentity)`に替えます。どちらも、止められるまで返りません。見続ける時間は`race`で決めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

LookAtFor(Npc:agent, Target:entity, Seconds:float)<suspends>:void =
    if (Actions := Npc.GetComponent[npc_actions_component]):
        race:
            Actions.Focus(Target)
            Sleep(Seconds)
```

向いたら次へ進みたいだけなら、`Focus`に`?LockFocus := false`を付けます。これは`MaintainFocus`には無かった指定です。

## 動きと注意点
デフォルトの設定のAIスポナーから出したNPCには`npc_actions_component`が付いておらず、`GetFocusInterface[]`のほうは取れました（v44.00）。`npc_actions_component`が取れないときは、NPCの定義に`npc_behavior`を指定しているかを確かめます。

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

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetFocusInterface`（拡張） | キャラクターから取り出す |
| `MaintainFocus` | 場所か人のほうを向き続ける。止められるまで返らない |

## 関連
- [npc_actions_component](../npc_actions_component/README.md)
- [navigatable](../navigatable/README.md)
