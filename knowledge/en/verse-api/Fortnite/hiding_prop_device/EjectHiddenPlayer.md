# hiding_prop_device.EjectHiddenPlayer

> Summary: Eject a specific player from this hiding prop.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Eject a specific player from this hiding prop.
EjectHiddenPlayer<public>(Player:player)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定した`Player`をこの隠れ場所から追い出す。失敗することがある（`<decides>`）。
ejecthiddenplayer_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (Target.EjectHiddenPlayer[Player]):
                Print("EjectHiddenPlayer が成功した")
            else:
                Print("EjectHiddenPlayer が失敗した")
```
