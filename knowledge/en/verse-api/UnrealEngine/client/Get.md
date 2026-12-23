# client.Get

> Summary: client.Get
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
Get<native><public>(Path:string)<suspends>:response
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Get("/") with a client whose client_id is not registered (wait up to 1 second)` → `response body=not body_response`

## Example
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

Fetch(Api:client)<suspends>:void =
    Response := Api.Get("/status")
    if (Body := body_response[Response]):
        Print(Body.GetBody())
```
