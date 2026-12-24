# array

> Summary: Functions for finding, taking, inserting, removing and replacing elements of an array. Call them directly on a value of an array type such as `[]int`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use an array for things with an order: a queue of players, a list of items, patrol points. To look something up by a name or a `player`, a `map` fits better.

None of these functions changes the original array. They return a new one, so nothing changes until you assign it back to a `var`.

## How to use it
This device keeps a waiting line: players join, leave in the middle and are called from the front.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

waiting_line_device := class(creative_device):

    @editable
    JoinButton:button_device = button_device{}

    @editable
    LeaveButton:button_device = button_device{}

    # Pressed by staff to call the next player
    @editable
    NextButton:button_device = button_device{}

    @editable
    Entrance:teleporter_device = teleporter_device{}

    var Waiting:[]agent = array{}

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnJoin)
        LeaveButton.InteractedWithEvent.Subscribe(OnLeave)
        NextButton.InteractedWithEvent.Subscribe(OnNext)
        GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    # Adds a player at the end unless already in line
    OnJoin(Agent:agent):void =
        if (not Waiting.Find[Agent]):
            set Waiting += array{Agent}

    OnLeave(Agent:agent):void =
        if (Rest := Waiting.RemoveFirstElement[Agent]):
            set Waiting = Rest

    # Also removes players who quit the game while in line
    OnPlayerRemoved(Player:player):void =
        if (not GetPlayspace().GetPlayers().Find[Player]):
            OnLeave(Player)

    OnNext(Staff:agent):void =
        if (First := Waiting[0], Rest := Waiting.RemoveElement[0]):
            set Waiting = Rest
            Entrance.Teleport(First)
```

The important part is assigning the result, as in `set Waiting = Rest`. Writing only `Waiting.RemoveFirstElement[Agent]` does not shorten the line.

## Removing by index or by value
| Goal | Function |
| --- | --- |
| You know the position | `RemoveElement[Index]` |
| You know the value and want one removed | `RemoveFirstElement[Value]` |
| Remove every equal value | `RemoveAllElements(Value)` |
| Remove a continuous range | `Remove[Start, Stop]` |

In an `[]int`, positions and values are both `int`, so it is easy to misread `RemoveElement[3]`. It takes a position. To remove by a condition, you can also collect what should stay: `for (X : Items, X.Score > 0) { X }`.

## Ranges and failure
Positions start at 0 and the end of a range is not included. `array{10, 20, 30, 20}.Slice[1, 3]` is `array{20, 30}`.

| Function | Succeeds for |
| --- | --- |
| `Items[Index]`, `RemoveElement`, `ReplaceElement` | 0 to `Length - 1` |
| `Insert` | 0 to `Length`. `Length` adds at the end |
| `Slice`, `Remove` | 0 ≤ start ≤ stop ≤ `Length` |
| `Last[]` | At least one element |

Negative positions do not count from the end. They fail. For the last element use `Last[]`, and for the one before it `Last[1]`. This function exists since v43.00.

A range that goes too far fails instead of being cut short. When there may be fewer elements than you want, as in "up to three", write `Items.Slice[0, Min(3, Items.Length)]`.

## Behavior and notes
- Functions that compare values, such as `Find`, only work for types that support `=`. `agent` and `<unique>` classes do, ordinary classes do not.
- `ReplaceAll` replaces a sequence, not a single value. Replacing `array{1, 2}` with `array{9}` in `array{1, 2, 3, 1, 2}` gives `array{9, 3, 9}`. It is the only one that is `<transacts>`.
- To add one element, write `set Items += array{Value}`.

## Declaration
```verse
# Returns the first index whose element in `Input` equals `ElementToFind`.
# Fails if ElementToFind does not exist in the array.
(Input:[]t where t:subtype(comparable)).Find<public>(ElementToFind:t)<computes><decides>:int = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the last element in `Input` if one exists.
# Fails if `Input.Length = 0`.
(Input:[]t where t:type).Last<public>()<computes><decides>:t = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the element at the position `OffsetFromLast` before the last element of `Input`.
# Fails if Input.Length <= OffsetFromLast, or if OffsetFromLast is negative.
(Input:[]t where t:type).Last<public>(OffsetFromLast:int)<computes><decides>:t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Fails unless `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `Input.Length-1`.
# Succeeds if `0 <= StartIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `InsertionIndex`.
(Input:[]t where t:type).Insert<public>(InsertionIndex:int, ElementsToInsert:[]t)<computes><decides>:[]t = external {}

# Makes an `array` by removing the element at `IndexToRemove` from `Input`.
# Succeeds if `0 <= IndexToRemove <= Input.Length-1`.
(Input:[]t where t:type).RemoveElement<public>(IndexToRemove:int)<computes><decides>:[]t = external {}

# Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`.
# Fails if `Input` did not contain any instances of `ElementToRemove`.
(Input:[]t where t:subtype(comparable)).RemoveFirstElement<public>(ElementToRemove:t)<computes><decides>:[]t = external {}

# Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`.
(Input:[]t where t:subtype(comparable)).RemoveAllElements<public>(ElementToRemove:t)<computes>:[]t = external {}

# Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Succeeds if `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Remove<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`.
# Succeeds if `0 <= IndexToReplace <= Input.Length-1`.
(Input:[]t where t:type).ReplaceElement<public>(IndexToReplace:int, ElementToReplaceWith:t)<computes><decides>:[]t = external {}

# Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` in `Input`.
# Fails if `Input` did not contain any instances of `ElementToReplace`.
(Input:[]t where t:subtype(comparable)).ReplaceFirstElement<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes><decides>:[]t = external {}

# Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`.
(Input:[]t where t:subtype(comparable)).ReplaceAllElements<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes>:[]t = external {}

# Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`.
# When there are multiple overlapping instances of `ElementsToReplace` in `Input`, only the position with the lowest index is replaced.
(Input:[]t where t:subtype(comparable)).ReplaceAll<public>(ElementsToReplace:[]t, Replacement:[]t)<transacts>:[]t = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Find` | The first position of an equal value. Fails if there is none. |
| `Last` | The last element, or one counted back from it. |
| `Slice` | Takes a continuous range. Without a stop it goes to the end. |
| `Insert` | Inserts the elements of another array before a position. |
| `RemoveElement`, `RemoveFirstElement`, `RemoveAllElements`, `Remove` | Removes by position, first match, all matches or range. |
| `ReplaceElement`, `ReplaceFirstElement`, `ReplaceAllElements` | Replaces by position, first match or all matches. |
| `ReplaceAll` | Replaces a sequence with another sequence. |

## Related
- [array in the language](../../../verse-language/array.md)
- [learn: adding and removing elements](https://learn.gorosuke.net/en/useful-api/array/add-remove/)
