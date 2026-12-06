# WebAPI.MakeClient

> Summary: WebAPI.MakeClient
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/WebAPI`

## Declaration
```verse
MakeClient<native><public>(ClientId:client_id)<converges>:client
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeClient with a self-made client_id derivative` → `made client`
