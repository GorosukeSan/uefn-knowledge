# enableable

> Summary: Implemented by classes whose instances can be enabled and disabled.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes whose instances can be enabled and disabled.
enableable<native><public> := interface<public>:
    # Enable this object.
    Enable<public>():void

    # Disable this object.
    Disable<public>():void

    # Succeeds if the object is enabled, fails if it’s disabled.
    IsEnabled<public>()<transacts><decides>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable this object. |
| [Disable](Disable.md) | Disable this object. |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it’s disabled. |
