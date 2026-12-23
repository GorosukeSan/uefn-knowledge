# body_response.GetBody

> Summary: body_response.GetBody
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
GetBody<native><public>()<computes>:string
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use the response of Get("") as body_response and GetBody (wait up to 1 second)` → `not body_response`

## Example
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

ReadBody(Response:body_response)<computes>:string =
    Response.GetBody()
```
