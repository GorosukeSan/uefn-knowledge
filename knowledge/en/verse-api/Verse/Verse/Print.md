# Verse.Print

> Summary: Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<native><public>(Message:string, ?Duration:float = external {}, ?Color:color = external {})<transacts><predicts>:void

# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<native><public>(Message:message, ?Duration:float = external {}, ?Color:color = external {})<transacts><predicts>:void

# Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. By default, `Color` is `NamedColors.White` and `Duration` is `2.0` seconds.
Print<public>(Message:diagnostic, ?Duration:float = external {}, ?Color:color = external {})<transacts>:void = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }
Warn(Text:string)<transacts>:void = Print(Text, ?Duration := 5.0, ?Color := NamedColors.Red)
```
