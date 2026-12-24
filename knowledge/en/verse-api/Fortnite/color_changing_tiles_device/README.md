# color_changing_tiles_device

> Summary: A tile that changes color when a player touches it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a floor-painting contest or a puzzle about matching colors. `ActivatedEvent` tells you who changed the color, but no function returns the current color. To judge the result, remember in Verse who changed each tile last.

## How to use it
Players paint over each other's tiles here. A button closes the game and dyes every tile in the team color of the person who holds the most.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# One tile and the last person to paint it
tile_owner := class:
    Tile:color_changing_tiles_device
    var MaybeOwner:?agent = false

    OnPainted(Agent:agent):void =
        set MaybeOwner = option{Agent}

paint_contest_device := class(creative_device):

    @editable
    Tiles:[]color_changing_tiles_device = array{}

    @editable
    FinishButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Owners := for (Tile : Tiles):
            tile_owner{Tile := Tile}
        Subscriptions := for (Owner : Owners):
            Owner.Tile.ActivatedEvent.Subscribe(Owner.OnPainted)
        FinishButton.InteractedWithEvent.Await()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        MaybeWinner := FindWinner(Owners)
        if (Winner := MaybeWinner?):
            for (Tile : Tiles):
                Tile.SetTeam(Winner)

    FindWinner(Owners:[]tile_owner):?agent =
        var Counts:[agent]int = map{}
        var Best:?agent = false
        var BestCount:int = 0
        for (Owner : Owners, Agent := Owner.MaybeOwner?):
            Count := (Counts[Agent] or 0) + 1
            if (set Counts[Agent] = Count) {}
            if (Count > BestCount):
                set BestCount = Count
                set Best = option{Agent}
        Best
```

There is one `tile_owner` per tile because `ActivatedEvent` sends only the person, not which tile it was. The owner is overwritten tile by tile, so a repainted tile automatically stops counting for the previous person.

`SetTeam` colors the tile with the team color of the person you pass. `Reset` returns it to its initial settings.

## Declaration
```verse
# Used to create a tile that changes colors when `agent`s interact with it.
color_changing_tiles_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device changes color.
    # Sends the `agent` that interacted with this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device to its initial settings.
    (/Fortnite.com/Devices/color_changing_tiles_device:)Reset<public>():void = external {}

    # Sets the color of the tile to `Agent`'s team color.
    (/Fortnite.com/Devices/color_changing_tiles_device:)SetTeam<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Arrives when the color changes. Sends the `agent` who touched it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Show` | Shows this device in the world. |
| `Hide` | Hides this device from the world. |
| `Reset` | Resets the tile to its initial settings. |
| `SetTeam` | Colors the tile with the person's team color. |
