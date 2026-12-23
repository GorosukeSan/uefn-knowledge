# Verse.Localize

> Summary: Makes a `string` by localizing `Message` based on the current `locale`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes a `string` by localizing `Message` based on the current `locale`.
Localize<native><public>(Message:message)<reads>:string
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Localize(Hello with <localizes>) and Localize(P23N(5))` → `plain=Hello withArg=n=5`

## Example
```verse
Score<localizes>(N:int):message = "Score: {N}"
ScoreText(N:int):string = Localize(Score(N))
```
