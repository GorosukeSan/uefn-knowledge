# client

> Summary: The object you send requests to your server with. Make it with `MakeClient` from [WebAPI](../WebAPI/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/WebAPI`

## How to use it
Pass a path to `Get` and it waits for the answer. This gives up after five seconds.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

event_client_id<internal> := class<final><computes>(client_id){}

FetchEventText()<suspends>:?string =
    Client := MakeClient(event_client_id{})
    race:
        block:
            Response := Client.Get("/event")
            if (Body := body_response[Response]):
                option{Body.GetBody()}
            else:
                false
        block:
            Sleep(5.0)
            false
```

You cannot write the type name `client` in your own code, so let the type be inferred when you store it. Decide what the game does without an answer, so it still works when the server is down.

## Declaration
```verse
client<native><public> := class<final><computes><internal>:
    Get<native><public>(Path:string)<suspends>:response
```

## Functions
| Function | Description |
| --- | --- |
| `Get` | Sends a GET request to the path and waits for the answer |

## Related
- [WebAPI](../WebAPI/README.md)
- [body_response](../body_response/README.md)
