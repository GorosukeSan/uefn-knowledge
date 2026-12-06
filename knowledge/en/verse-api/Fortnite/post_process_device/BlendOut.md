# post_process_device.BlendOut

> Summary: Starts blending out the post process effect to 0 strength only for the instigating `Agent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Starts blending out the post process effect to 0 strength only for the instigating `Agent`.
BlendOut<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
