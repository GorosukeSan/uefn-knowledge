# Marketplace.RestrictDirectPromptsToPurchase

> Summary: Informs if usage of direct prompts to purchase is restricted for `Player`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Informs if usage of direct prompts to purchase is restricted for `Player`.
RestrictDirectPromptsToPurchase<native><public>(Player:player)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RestrictDirectPromptsToPurchase for a player` → `allowed`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanPrompt(Player:player)<reads>:logic =
    # 直接の購入案内に制限があるプレイヤーでは成功する
    if (RestrictDirectPromptsToPurchase[Player]):
        false
    else:
        true
```
