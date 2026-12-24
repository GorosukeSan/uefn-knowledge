# fort_character.PutInStasis

> Summary: Holds the character in place until `ReleaseFromStasis` is called. Use it for a start line, a cutscene, or to kill leftover momentum after a teleport.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
PutInStasis<public>(Args:stasis_args)<transacts>:void
```

## How to use it
The three `logic` fields of `stasis_args` choose what stays allowed. Use `AllowTurning := true` to let players look around while waiting, and `false` when the camera must stay fixed too.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Holds everyone in place, counts to three, then releases them together
start_line_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            HoldAndRelease()

    HoldAndRelease()<suspends>:void =
        Runners := for:
            Player : GetPlayspace().GetPlayers()
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
        do:
            Character
        for (Runner : Runners):
            Runner.PutInStasis(stasis_args{AllowTurning := true, AllowFalling := true, AllowEmotes := false})
        for (Count := 0..2):
            Print("{3 - Count}")
            Sleep(1.0)
        for (Runner : Runners):
            Runner.ReleaseFromStasis()
```

The held characters are kept in `Runners` and the same array is used for the release. Collecting everyone again just before the release would miss, for example, people eliminated during the count, and no longer match who was held.

## Held in the air, the body floats
Without `AllowFalling`, a character held in the air stays at that height. On v44.00 it did not drop at all during 0.5 seconds of stasis, then fell about 3 m in the 0.5 seconds after release.

If someone may be mid-jump, set `AllowFalling := true` as above, or wait for `IsOnGround[]` first.

## Order with teleports
`TeleportTo[]` fails right after `PutInStasis`, so move first and hold second. To turn a held character, release, call `TeleportTo[]` and hold again, all in the same frame.

## Holding from several features
Stasis does not stack. If a menu and a cutscene hold the same person, the first `ReleaseFromStasis` also ends the other hold. Create one owner that counts the reasons and releases only when none are left ([how to write it](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md), section 8).

## Related
- [stasis_args](../stasis_args/README.md)
- [TeleportTo](TeleportTo.md)
