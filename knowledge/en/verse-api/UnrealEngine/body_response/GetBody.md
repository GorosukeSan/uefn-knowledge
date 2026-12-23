# body_response.GetBody

> Summary: body_response.GetBody
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
GetBody<native><public>()<computes>:string
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: `Use the response of Get("") as body_response and GetBody (wait up to 1 second)` → `not body_response`

## Example
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

ReadBody(Response:body_response)<computes>:string =
    Response.GetBody()
```
