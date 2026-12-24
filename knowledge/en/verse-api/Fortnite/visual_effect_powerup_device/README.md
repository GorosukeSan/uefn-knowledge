# visual_effect_powerup_device

> Summary: A powerup that makes the player who picks it up glow or gives them an outline.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to make someone stand out, such as a player who was spotted or the one carrying the flag. Section 3 of [character effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md) covers attaching your own Niagara effect to the body.

## How to use it
A player who steps on the sensor trigger glows for 20 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spotted_glow_device := class(creative_device):

    # Placed where players get spotted
    @editable
    SensorTrigger:trigger_device = trigger_device{}

    @editable
    Glow:visual_effect_powerup_device = visual_effect_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Glow.SetDuration(20.0)
        set Subscriptions = array{SensorTrigger.TriggeredEvent.Subscribe(OnSpotted)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSpotted(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Glow.Pickup(Agent)
```

Choose between a glow and an outline in *Visual Effect* in the Details panel. The color and who can see it are set there too. No Verse function changes them (v44.10), so place two devices if you need two colors.

Functions shared by all powerups, such as `Pickup` and `SetDuration`, are in [powerup_device](../powerup_device/README.md).

## Declaration
```verse
# Used to trigger a visual effect (a glow or an outline) when `agent`s pick it up.
visual_effect_powerup_device<public> := class<concrete><final>(powerup_device):
```

## Related
- [powerup_device](../powerup_device/README.md)
- [Character effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
