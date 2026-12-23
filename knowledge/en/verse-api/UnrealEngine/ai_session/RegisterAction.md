# ai_session.RegisterAction

> Summary: Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals. When Required is true, the model must emit this every response. Returns a cancelable that unregisters the action.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4120}
# Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals.
# When Required is true, the model must emit this every response.
# Returns a cancelable that unregisters the action.
RegisterAction<native><public>(Definition:prompt_binding_definition, Required:logic, output_type:type, Callback:type {_(:output_type):void})<transacts>:cancelable
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4120}` (usable in projects uploaded with v41.20 or later)

## Behavior in the editor
- Partially verified (v43.12, in the editor): passing an ordinary class (with one field of `string`, marked `@ai_description`) as the output type causes an unrecoverable runtime error at the moment of the call, and all Verse in the session stops. The message is `ErrRuntime_Internal: An internal runtime error occurred. (Structured data request failed - Disallowed type.)`. It passes the type check.

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

open_door_args := struct:
    Seconds:float

Register(Session:ai_session)<transacts>:cancelable =
    Definition := prompt_binding_definition{Name := OpenName, Description := OpenDescription}
    # AI がこの動作を選ぶと OnOpen が呼ばれる
    Session.RegisterAction(Definition, false, open_door_args, OnOpen)

OnOpen(Args:open_door_args)<transacts>:void =
    Print("open for {Args.Seconds}")

OpenName<localizes>:message = "ドアを開ける"
OpenDescription<localizes>:message = "指定した秒数だけドアを開ける"
```
