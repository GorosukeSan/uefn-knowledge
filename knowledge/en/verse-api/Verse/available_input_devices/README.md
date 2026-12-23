# available_input_devices

> Summary: Flags for input devices currently available to the player. Updates at runtime as devices connect or disconnect. `Touch` is a platform capability and does not change during a session. On desktop, `Keyboard` and `Mouse` report the platform's capability and are always true.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Input`

## Declaration
```verse
# Flags for input devices currently available to the player. Updates at runtime as devices connect or disconnect. `Touch` is a platform capability and does not change during a session. On desktop, `Keyboard` and `Mouse` report the platform's capability and are always true.
available_input_devices<native><public> := struct:
    Gamepad<native><public>:logic = external {}

    Keyboard<native><public>:logic = external {}

    Mouse<native><public>:logic = external {}

    Touch<native><public>:logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Gamepad` | `Gamepad<native><public>:logic = external {}` |  |
| `Keyboard` | `Keyboard<native><public>:logic = external {}` |  |
| `Mouse` | `Mouse<native><public>:logic = external {}` |  |
| `Touch` | `Touch<native><public>:logic = external {}` |  |
