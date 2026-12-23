# WebAPI.MakeClient

> Summary: WebAPI.MakeClient
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
MakeClient<native><public>(ClientId:client_id)<converges>:client
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- v44.00: `MakeClient with a self-made client_id derivative` → `made client`

## Example
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

Open(Id:client_id):client =
    MakeClient(Id)
```
