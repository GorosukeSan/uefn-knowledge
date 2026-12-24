# character_device

> Summary: Places one mannequin in the shape of a character that players can interact with and that can emote.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for characters that stay in one place, such as a shopkeeper or a guide. Devices that show a character differ in what they can do.

| What you want | Device |
| --- | --- |
| One character that reacts when spoken to | `character_device` |
| A conversation with choices | [conversation_device](../conversation_device/README.md) |
| A dancing hologram, which can copy a player's look | [dance_mannequin_device](../dance_mannequin_device/README.md) |
| Animate your own skeletal mesh | [animated_mesh_device](../animated_mesh_device/README.md) |
| A character that walks or fights | [npc_spawner_device](../npc_spawner_device/README.md) |

## How to use it
This guide gives an item to each person the first time they talk to it, and replies with an emote every time.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guide_character_device := class(creative_device):

    @editable
    Guide:character_device = character_device{}

    @editable
    StarterItem:item_granter_device = item_granter_device{}

    var HasReceived:[agent]logic = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Guide.InteractedWithEvent.Await()
            Guide.PlayEmote()
            if (not HasReceived[Agent], set HasReceived[Agent] = true):
                StarterItem.GrantItem(Agent)
```

By default players cannot interact with it. Set *Interact Type* to *Send Event Only* so that they can, and `InteractedWithEvent` arrives. *Interaction Text* sets the prompt.

`PlayEmote` plays the emote chosen in the *Emote* setting. Verse cannot choose another one. To switch between emotes, place several devices with the same look in one spot and swap them with `Show` and `Hide`.

## Declaration
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
    # Signaled when an `agent` interacts with this device.
    # Sends the `agent` that interacted with this device.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device.
    Show<public>():void = external {}

    # Hides this device.
    Hide<public>():void = external {}

    # Plays an emote on the character created by this device.
    PlayEmote<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `InteractedWithEvent` | `listenable(agent)` | Sends the `agent` who interacted with it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Show` | Shows the mannequin. |
| `Hide` | Hides the mannequin. |
| `PlayEmote` | Plays the emote chosen in the settings. |
