# Marketplace.RestrictPaidRandomItems

> Summary: Informs if usage of paid random items is restricted for `Player` due to platform, territory, age, or user configuration restrictions.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Informs if usage of paid random items is restricted for `Player`
# due to platform, territory, age, or user configuration restrictions.
RestrictPaidRandomItems<native><public>(Player:player)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `RestrictPaidRandomItems / RestrictDirectPromptsToPurchase on a player` → `random=allowed prompts=allowed`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanSellRandom(Player:player)<reads>:logic =
    # Succeeds for players with restrictions on paid random items
    if (RestrictPaidRandomItems[Player]):
        false
    else:
        true
```
