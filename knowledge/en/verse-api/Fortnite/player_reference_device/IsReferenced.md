# player_reference_device.IsReferenced

> Summary: Is true when `Agent` is the player being referenced by the device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true when `Agent` is the player being referenced by the device.
IsReferenced<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; agrees with GetAgent before and after Register / Clear): `GetAgent → Register(P) → GetAgent, IsReferenced → GetStatValue → Activate → Clear → GetAgent, IsReferenced` → `agent0=none | register->agent=player isReferenced=1 stat=0 | clear->agent=none isReferenced=0`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsReferenced, GetAgent and events): `Register → Activate → Disable → Activate, Register → Enable → Register → Clear. Running totals of IsReferenced, GetAgent and events` → `| start: ref=0 agent=0 stat=0 act=0 upd=0 fail=0 repl=0 | register: ref=1 agent=1 stat=0 act=0 upd=1 fail=0 repl=0 | activate: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | disable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | activateOff: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | enable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | registerAgain: ref=1 agent=1 stat=0 act=1 upd=2 fail=0 repl=1 | clear: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 | activateEmpty: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isreferenced_example := class(creative_device):
    @editable
    Device:player_reference_device = player_reference_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsReferenced[Agent]):
            Print("参照されているプレイヤー")
        else:
            Print("参照されていない")
```
