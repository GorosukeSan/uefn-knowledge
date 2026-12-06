# fort_glide_component.SetGliderRedeploy

> Summary: fort_glide_component.SetGliderRedeploy
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetGliderRedeploy(true) → read GliderRedeploy back → restore` → `before=f afterSet=t restored=f`
