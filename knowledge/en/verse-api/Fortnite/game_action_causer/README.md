# game_action_causer

> Summary: Implemented by Fortnite objects that can be passed through game action events, such as damage and heal. For example: player, vehicle, or weapon.  Event Listeners often use `game_action_causer` to pass along additional information about what weapon caused the damage. Systems will then use that information for completing quests or processing game specific event logic.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implemented by Fortnite objects that can be passed through game action events, such as damage and heal.
# For example: player, vehicle, or weapon.
# 
# Event Listeners often use `game_action_causer` to pass along additional information about what weapon caused the damage.
# Systems will then use that information for completing quests or processing game specific event logic.
game_action_causer<native><public> := interface:
```
