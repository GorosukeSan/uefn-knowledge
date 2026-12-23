# campfire_device.Extinguish

> Summary: Extinguishes this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Extinguishes this device.
Extinguish<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; the calls made and the Lit / Extinguished events agree (no event for Extinguish while already out)): `Subscribe to events → Extinguish(P) → Light(P) → AddWood → Extinguish(P) → Disable → Enable → Light(P), and the order of events received` → `firstExtinguish=[] then=lit,extinguished,disabled,enabled,lit`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): calling it on an unlit fire does not fire ExtinguishedEvent.
- Partially verified (v44.00, in the editor): `Extinguish → Light → AddWood → Disable → Light → Enable → Light → Extinguish. Running totals of events` → `| start: en=0 dis=0 lit=0 ext=0 pulse=0 enter=0 | ext: en=0 dis=0 lit=0 ext=0 pulse=0 enter=0 | light: en=0 dis=0 lit=1 ext=0 pulse=1 enter=0 | lightAgain: en=0 dis=0 lit=1 ext=0 pulse=2 enter=0 | wood: en=0 dis=0 lit=1 ext=0 pulse=3 enter=0 | off: en=0 dis=1 lit=1 ext=0 pulse=3 enter=0 | lightOff: en=0 dis=1 lit=1 ext=0 pulse=3 enter=0 | on: en=1 dis=1 lit=1 ext=0 pulse=3 enter=0 | lightOn: en=1 dis=1 lit=2 ext=0 pulse=4 enter=0 | ext2: en=1 dis=1 lit=2 ext=1 pulse=4 enter=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスの火を消す。
extinguish_example := class(creative_device):
    @editable
    Target:campfire_device = campfire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Extinguish(Agent)
```
