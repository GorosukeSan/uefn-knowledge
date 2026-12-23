# navigatable.NavigateTo

> 要約: 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`navigation_result`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
# Navigate toward the specified target
NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}`: 非推奨

## 実機での挙動
- 確認済み（v44.00 実機、戻り値 Reached と、位置の差）: `AI スポナー（既定）の NPC で前へ 400cm、ReachRadius 50` → Reached、325cm 動き目標まで 75cm

## 注意点
- 非推奨：`npc_actions_component.NavigateTo`を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

navigateto_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                spawn{Run(Nav)}

    Run(Nav:navigatable)<suspends>:void =
        Target := MakeNavigationTarget(vector3{X := 1000.0, Y := 0.0, Z := 0.0})
        Result := Nav.NavigateTo(Target)
        Print("ナビゲーション終了")
```
