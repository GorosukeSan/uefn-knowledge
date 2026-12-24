# prompt_binding_definition

> Summary: The name and description of an action an AI character can pick. The AI reads both to decide when to use it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
Pass it to `RegisterAction` on an [ai_session](../ai_session/README.md). This opens a shop when a player asks.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

OpenShopName<localizes>:message = "Open shop"
OpenShopDescription<localizes>:message = "Use when the player wants to see or buy goods"

open_shop_choice := struct:
    # Whether the player is in a hurry
    IsHurried:logic

AllowOpenShop(Session:ai_session, OnChosen:type{_(:open_shop_choice):void}):cancelable =
    Definition := prompt_binding_definition{Name := OpenShopName, Description := OpenShopDescription}
    Session.RegisterAction(Definition, false, open_shop_choice, OnChosen)
```

In `Description`, write when to use the action rather than only what it does. "When the player wants to see the goods" guides the AI better than "opens the shop".

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4120}
# Describes a capability registered on a session. The Name and Description are provided to the AI in the prompt.
prompt_binding_definition<native><public> := struct:
    # Human-readable name the AI prompt sees when deciding which capability to call.
    Name<native><public>:message

    # Describes when/why the AI prompt should pick this capability.
    Description<native><public>:message
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` | `message` | Name of the action |
| `Description` | `message` | When and why to use it |

## Related
- [ai_session](../ai_session/README.md)
