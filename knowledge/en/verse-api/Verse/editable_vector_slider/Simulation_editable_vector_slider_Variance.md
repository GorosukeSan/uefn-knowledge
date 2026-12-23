# editable_vector_slider.Simulation_editable_vector_slider_Variance

> Summary: editable_vector_slider.Simulation_editable_vector_slider_Variance
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
```verse
(/Verse.org/Simulation/editable_vector_slider:)Simulation_editable_vector_slider_Variance<private>():tuple(t, t, t, t) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
