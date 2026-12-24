# fort_hud_controller

> Summary: Hides and shows the HUD that Fortnite draws itself, such as the health bar and the minimap. It works for one player or for everyone.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## How to use it
Get it with `GetPlayspace().GetHUDController()` and pass the elements as an array. This hides the minimap while a player is inside a maze.

(type-checked, v44.10)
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
        # Do not leave it hidden for players still in the maze
        for (Player : GetPlayspace().GetPlayers()):
            GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, HiddenElements)

    OnEnter(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().HideElementsForPlayer(Player, HiddenElements)

    OnExit(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, HiddenElements)
```

To put it back, use `ResetElementsForPlayer`, not `ShowElementsForPlayer`. `Show` leaves a rule that says "always display this for this player", so the element stays up for them even if you later hide it for everyone with `HideElements`. `Reset` removes the rule altogether.

## Behavior and notes
### Rules for one player win
If the same element has a rule for everyone and one for a single player, the single player's rule wins. They are also cleared separately: `ResetElementVisibility` does not bring back something hidden with `HideElementsForPlayer`. Call `ResetElementsForPlayer`.

### Health is two elements
The health bar and its number are separate. If you hide everything and then show only `creative_hud_identifier_health`, the number stays hidden. Pass `creative_hud_identifier_health_numbers` as well. Shields work the same way.

### Hiding a lot at once
`player_hud_identifier_all` includes the item slots. If you want to keep something, list what to hide one by one ([controlling the standard HUD](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)).

## Declaration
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

## Functions
| Function | Description |
| --- | --- |
| `HideElementsForPlayer` | Hides elements for one player |
| `ShowElementsForPlayer` | Always shows elements for one player |
| `ResetElementsForPlayer` | Clears the rules for one player |
| `HideElements` | Hides elements for everyone |
| `ShowElements` | Always shows elements for everyone |
| `ResetElementVisibility` | Clears the rules for everyone |

## Related
- [hud_element_identifier](../hud_element_identifier/README.md)
- [hud_controller_device](../hud_controller_device/README.md)
