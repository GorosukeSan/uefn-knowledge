# Random

> Summary: The module for random numbers. It has three functions: a random integer, a random decimal and shuffling an array.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Random`

## Choosing a function
| Goal | Use |
| --- | --- |
| Pick an index, roll a die | `GetRandomInt(1, 6)` |
| Win by chance, scatter positions | `GetRandomFloat(0.0, 1.0)` |
| Use everything once in a random order | `Shuffle(Items)` |

## How to use it
This device picks a prize when a button is pressed and sometimes gives a jackpot.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

prize_button_device := class(creative_device):

    @editable
    DrawButton:button_device = button_device{}

    @editable
    Prizes:[]item_granter_device = array{}

    @editable
    Jackpot:item_granter_device = item_granter_device{}

    # Chance of the jackpot (0 to 1)
    @editable
    JackpotRate:float = 0.05

    OnBegin<override>()<suspends>:void =
        DrawButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (GetRandomFloat(0.0, 1.0) < JackpotRate):
            Jackpot.GrantItem(Agent)
        else if (Prize := Prizes[GetRandomInt(0, Prizes.Length - 1)]):
            Prize.GrantItem(Agent)
```

Both ends are included, so the upper limit for an array is `Length - 1`, not `Length`. For an empty array it becomes `-1`, but `Prizes[…]` then fails, and the `if` handles it.

For a chance, check whether a random number from 0 to 1 is below the rate. A `JackpotRate` of 0.05 wins about once in 20 presses.

## Behavior and notes
- Each pick is independent, so the same result can come twice in a row. To avoid that, use a shuffled array from the front and shuffle again when it runs out ([picking without repeats](../../../uefn/06_Samples/NoRepeatRandom.md)).
- To make some results more likely, draw a number up to the sum of the weights ([weighted loot](../../../uefn/06_Samples/WeightedLoot.md)).
- `Shuffle` returns a new array. The original does not change, so use the result.
- The two arguments may be in either order.
- The v44.10 digest has no function for setting a seed. To repeat a sequence, keep the results in an array.
- The functions are `<transacts>`, so you cannot call them from your own functions that are only `<computes>` or `<reads>`.

## Declaration
```verse
# Returns a uniformly distributed, cryptographically-secure random `int` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomInt<native><public>(Low:int, High:int)<transacts>:int

# Returns a uniformly distributed, cryptographically-secure random `float` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomFloat<native><public>(Low:float, High:float)<transacts>:float

# Makes an `array` with the same elements as `Input` shuffled in a random order.
Shuffle<public>(Input:[]t where t:type)<transacts>:[]t = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `GetRandomInt` | An integer between two values, both included. |
| `GetRandomFloat` | A decimal between two values, both included. |
| `Shuffle` | A new array with the elements in random order. |

## Related
- [learn: random numbers](https://learn.gorosuke.net/en/verse-math/number/random/)
