# player_reference_device.Register

> Summary: Registers `Agent` as the `agent` being tracked by this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Registers `Agent` as the `agent` being tracked by this device.
Register<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; GetAgent and IsReferenced agree): `GetAgent → Register(P) → GetAgent, IsReferenced → GetStatValue → Activate → Clear → GetAgent, IsReferenced` → `agent0=none | register->agent=player isReferenced=1 stat=0 | clear->agent=none isReferenced=0`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Register → Activate → Disable → Activate, Register → Enable → Register → Clear. Running totals of IsReferenced, GetAgent and events` → `| start: ref=0 agent=0 stat=0 act=0 upd=0 fail=0 repl=0 | register: ref=1 agent=1 stat=0 act=0 upd=1 fail=0 repl=0 | activate: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | disable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | activateOff: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | enable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | registerAgain: ref=1 agent=1 stat=0 act=1 upd=2 fail=0 repl=1 | clear: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 | activateEmpty: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 `
- Partially verified (v44.00, in the editor): AgentUpdatedEvent fires on every Register, and AgentReplacedEvent also fires on the second Register (even for the same person).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

register_example := class(creative_device):
    @editable
    Device:player_reference_device = player_reference_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を追跡対象にする。
        Device.Register(Agent)
```
