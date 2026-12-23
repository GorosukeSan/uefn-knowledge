# Marketplace.RestrictPaidRandomItems

> Summary: Informs if usage of paid random items is restricted for `Player` due to platform, territory, age, or user configuration restrictions.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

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
- Partially verified (v44.00, in the editor): `RestrictPaidRandomItems / RestrictDirectPromptsToPurchase on a player` → `random=allowed prompts=allowed`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanSellRandom(Player:player)<reads>:logic =
    # 有料ランダムアイテムに制限があるプレイヤーでは成功する
    if (RestrictPaidRandomItems[Player]):
        false
    else:
        true
```
