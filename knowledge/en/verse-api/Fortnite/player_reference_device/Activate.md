# player_reference_device.Activate

> Summary: Ends the round/game.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ends the round/game.
Activate<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAgent → Register(P) → GetAgent, IsReferenced → GetStatValue → Activate → Clear → GetAgent, IsReferenced` → `agent0=none | register->agent=player isReferenced=1 stat=0 | clear->agent=none isReferenced=0`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsReferenced, GetAgent and events): `Register → Activate → Disable → Activate, Register → Enable → Register → Clear. Running totals of IsReferenced, GetAgent and events` → `| start: ref=0 agent=0 stat=0 act=0 upd=0 fail=0 repl=0 | register: ref=1 agent=1 stat=0 act=0 upd=1 fail=0 repl=0 | activate: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | disable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | activateOff: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | enable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | registerAgain: ref=1 agent=1 stat=0 act=1 upd=2 fail=0 repl=1 | clear: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 | activateEmpty: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 `
- Partially verified (v44.00, in the editor): ActivatedEvent fires only when a person is registered and it is enabled. It does not fire while disabled or after Clear.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:player_reference_device = player_reference_device{}

    OnBegin<override>()<suspends>:void =
        # ラウンドまたはゲームを終了する。
        Device.Activate()
```
