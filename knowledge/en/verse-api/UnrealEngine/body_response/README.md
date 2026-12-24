# body_response

> Summary: An answer from the server that has a body. `GetBody()` returns the text inside.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/WebAPI`

## How to use it
`Get` on [client](../client/README.md) returns the parent type, `response`. Cast it with `body_response[…]`; there is a body only when the cast succeeds.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/WebAPI }

shop_client_id<internal> := class<final><computes>(client_id){}

# Pass the text to use when there is no answer
FetchOr(Path:string, Fallback:string)<suspends>:string =
    Client := MakeClient(shop_client_id{})
    Response := Client.Get(Path)
    if (Body := body_response[Response]):
        Body.GetBody()
    else:
        Fallback
```

The body is a plain `string`. If the server answers in JSON, read it with `Parse` from [JSON](../JSON/README.md).

## Declaration
```verse
body_response<native><public> := class<internal>(response):
    GetBody<native><public>()<computes>:string
```

## Functions
| Function | Description |
| --- | --- |
| `GetBody` | Returns the body as a `string` |

## Related
- [WebAPI](../WebAPI/README.md)
- [client](../client/README.md)
- [JSON](../JSON/README.md)
