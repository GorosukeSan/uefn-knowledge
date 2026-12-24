# stasis_args

> Summary: Chooses what a character may still do while held by [PutInStasis](../fort_character/PutInStasis.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
The three fields are the actions allowed while the character is held. Only those set to `true` are possible.

| Situation | `AllowTurning` | `AllowFalling` | `AllowEmotes` |
| --- | --- | --- | --- |
| Waiting at the start line, free to look around | `true` | `true` | either |
| A scene that fixes the direction too | `false` | `false` | `false` |
| Posing on a photo stage | `false` | `true` | `true` |

## How to use it
```verse
Character.PutInStasis(stasis_args{AllowTurning := true, AllowFalling := true, AllowEmotes := false})
```

Writing all three makes the intent clear to readers. [PutInStasis](../fort_character/PutInStasis.md) covers holding and releasing in full.

## Behavior and notes
- Holding someone in midair with `AllowFalling := false` leaves them floating there. Use `true` if you might catch players in a jump.

## Declaration
```verse
# Parameters for `fort_character.PutInStasis` function.
stasis_args<native><public> := struct:
    # Controls if `fort_character` can still turn while in stasis.
    AllowTurning<native><public>:logic = external {}

    # Controls if `fort_character` can still fall while in stasis.
    AllowFalling<native><public>:logic = external {}

    # Controls if `fort_character` can still perform emotes while in stasis.
    AllowEmotes<native><public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AllowTurning` | `logic` | Whether the character can turn. |
| `AllowFalling` | `logic` | Whether the character can fall. |
| `AllowEmotes` | `logic` | Whether the character can emote. |

## Related
- [Teleporting and holding players](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
