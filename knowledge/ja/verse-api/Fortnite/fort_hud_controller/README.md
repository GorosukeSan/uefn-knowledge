# fort_hud_controller

> 要約: 体力バーやミニマップなど、Fortniteがもともと出しているHUDを、隠したり戻したりします。1人だけにも全員にも使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 使い方
`GetPlayspace().GetHUDController()`で取り出して、対象のHUDを配列で渡します。次の例は、迷路に入っている間だけミニマップを隠します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

maze_hud_device := class(creative_device):
    @editable
    MazeZone:volume_device = volume_device{}

    HiddenElements:[]hud_element_identifier = array{creative_hud_identifier_minimap{}}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            MazeZone.AgentEntersEvent.Subscribe(OnEnter)
            MazeZone.AgentExitsEvent.Subscribe(OnExit)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        # 迷路に人がいるまま終わっても、隠したままにしない
        for (Player : GetPlayspace().GetPlayers()):
            GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, HiddenElements)

    OnEnter(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().HideElementsForPlayer(Player, HiddenElements)

    OnExit(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, HiddenElements)
```

戻すときに使うのは、`ShowElementsForPlayer`ではなく`ResetElementsForPlayer`です。`Show`は「この人には必ず表示する」という指定を残すので、あとで`HideElements`で全員のHUDを隠しても、その人にだけ出たままになります。`Reset`は指定そのものを取り消します。

## 動きと注意点
### プレイヤー別の指定が優先される
同じHUDに全員向けと1人向けの両方を指定すると、1人向けが勝ちます。消すほうも別々で、`HideElementsForPlayer`で隠したHUDは`ResetElementVisibility`では戻りません。`ResetElementsForPlayer`を呼びます。

### 体力は2つに分かれている
体力のバーと数字は別のHUDです。全部隠してから体力だけ出したいときに`creative_hud_identifier_health`だけを渡すと、数字は出ません。`creative_hud_identifier_health_numbers`も一緒に渡します。シールドも同じです。

### まとめて隠すとき
`player_hud_identifier_all`には、アイテムのスロットも含まれます。残したいHUDがあるなら、隠す物を1つずつ並べます（[標準HUDの表示](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)）。

## 宣言
```verse
# A HUD controller that allows for showing and hiding of HUD elements.
fort_hud_controller<native><public> := interface<epic_internal>:
    # Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    ShowElements<public>(HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    HideElements<public>(HUDElements:[]hud_element_identifier):void

    # Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
    ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void

    # Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    HideElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
    ResetElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `HideElementsForPlayer` | 1人のHUDを隠す |
| `ShowElementsForPlayer` | 1人のHUDを必ず表示する |
| `ResetElementsForPlayer` | 1人向けの指定を取り消す |
| `HideElements` | 全員のHUDを隠す |
| `ShowElements` | 全員のHUDを必ず表示する |
| `ResetElementVisibility` | 全員向けの指定を取り消す |

## 関連
- [hud_element_identifier](../hud_element_identifier/README.md)
- [hud_controller_device](../hud_controller_device/README.md)
