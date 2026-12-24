# WebAPI (module)

> Summary: Lets an island send requests to your own server. Only developers licensed by Epic can use it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/WebAPI`

## How to use it
Make one class based on `client_id` and pass it to `MakeClient`. On the server side, the Verse path of that class is registered as the key that decides where requests go.

This fetches the text of a news message.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/WebAPI }

news_client_id<internal> := class<final><computes>(client_id){}

# false when no body comes back
FetchNews()<suspends>:?string =
    Client := MakeClient(news_client_id{})
    Response := Client.Get("/news")
    if (Body := body_response[Response]):
        option{Body.GetBody()}
    else:
        false
```

Always keep the `client_id` class `<internal>`. It is the private key to your server, so never make it `<public>`.

## Behavior and notes
With a `client_id` that was not registered, `MakeClient` and `Get` raised no error; the `response` just had no body (v44.00). When nothing arrives, check first whether the cast to `body_response` succeeds.

## Functions
| Function | Description |
| --- | --- |
| `MakeClient` | Makes a [client](../client/README.md) for requests from a `client_id` |

## Related
- [client](../client/README.md)
- [body_response](../body_response/README.md)
- [JSON](../JSON/README.md)
