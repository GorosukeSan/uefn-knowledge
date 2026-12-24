# hero_chest_rank

> Summary: How good a [hero_chest_device](../hero_chest_device/README.md) is. From low to high: C, B, A and S.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as the `ChestRank` of a chest to decide its loot and the rank shown above it. Use it to match the reward to the difficulty.

```verse
# The faster the clear, the better the chest
if (ClearSeconds < 60.0):
    set Chest.ChestRank = hero_chest_rank.S
else if (ClearSeconds < 180.0):
    set Chest.ChestRank = hero_chest_rank.A
else:
    set Chest.ChestRank = hero_chest_rank.C
```

When you need text for the screen, the chest's `GetRankAsString()` returns it, so you do not need a `case`.

## Declaration
```verse
hero_chest_rank<public> := enum<open>:
    C
    B
    A
    S
```

## Values
| Value | Meaning |
| --- | --- |
| `C` | The lowest rank. |
| `B` | The second lowest rank. |
| `A` | The second highest rank. |
| `S` | The highest rank. |
