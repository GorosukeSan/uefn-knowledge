# Marketplace.RestrictDirectPromptsToPurchase

> Summary: Informs if usage of direct prompts to purchase is restricted for `Player`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Informs if usage of direct prompts to purchase is restricted for `Player`.
RestrictDirectPromptsToPurchase<native><public>(Player:player)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `RestrictDirectPromptsToPurchase for a player` → `allowed`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanPrompt(Player:player)<reads>:logic =
    # Succeeds for players with restrictions on direct purchase prompts
    if (RestrictDirectPromptsToPurchase[Player]):
        false
    else:
        true
```
