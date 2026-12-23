# Marketplace.RestrictDirectPromptsToPurchase

> Summary: DEPRECATED - Use `RestrictDirectPromptsToPurchase` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `RestrictDirectPromptsToPurchase` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `RestrictDirectPromptsToPurchase` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)RestrictDirectPromptsToPurchase<public>(Player:player)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `RestrictDirectPromptsToPurchase` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RestrictPaidRandomItems and RestrictDirectPromptsToPurchase of Fortnite and UnrealEngine for this player` → `paidRandom fn=not ue=not | directPrompts fn=not ue=not`

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

restrictdirectpromptstopurchase_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            spawn{Run(Player)}

    Run(Player:player)<suspends>:void =
        if (RestrictDirectPromptsToPurchase[Player]):
            Print("購入への直接誘導は制限されている")
        else:
            Print("制限されていない")
```
