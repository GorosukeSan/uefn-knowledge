# conversation_device.GetActiveConversationsCount

> Summary: Returns the count of currently-active conversations with this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the count of currently-active conversations with this device.
GetActiveConversationsCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスで現在進行中の会話の数を返す。
getactiveconversationscount_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetActiveConversationsCount()
        Print("GetActiveConversationsCount の値: {Value}")
```
