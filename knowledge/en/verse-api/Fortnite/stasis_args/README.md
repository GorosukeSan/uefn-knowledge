# stasis_args

> Summary: Parameters for `fort_character.PutInStasis` function.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AllowTurning` | `AllowTurning<native><public>:logic = external {}` | Controls if `fort_character` can still turn while in stasis. |
| `AllowFalling` | `AllowFalling<native><public>:logic = external {}` | Controls if `fort_character` can still fall while in stasis. |
| `AllowEmotes` | `AllowEmotes<native><public>:logic = external {}` | Controls if `fort_character` can still perform emotes while in stasis. |
