# Overload rules (combinations of types that cannot be told apart)

> Summary: Parameter types that "can receive the same value" cannot be overloaded under one name. Differences in effects only, in the order of named arguments only, or in the presence of default values only are also not allowed. An overloaded name cannot be passed as a function value. Refer to this when adding functions with the same name or giving a utility a generic name. An ambiguous overload gives 3518 (→ [CompileErrorCodes](CompileErrorCodes.md)).
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- Lining up overloads for int and rational, or for `?t` and logic, thinking "the types differ so it is fine", gives an ambiguity error.
- Because of automatic conversion between tuples and multiple arguments, and for array arguments, signatures that look different still collide.
- A unique class is a subtype of comparable, so it collides with a function taking `comparable`.

## Solution
### 1. Combinations that cannot be overloaded (official docs)
| Combination | Reason |
|---|---|
| int and rational | int is a subtype of rational |
| `?t` and logic | both accept `false` |
| `[]t` and `[k]v`, function types and arrays / maps | can receive the same value |
| an interface and any class | a subclass may implement that interface |
| classes in a parent-child relationship | a child's value is also a parent's value |
| `void` and anything | `void` accepts anything |
| empty tuple and array, `tuple(a)` and `[int]a`, `tuple(int)` and `?int` | their value representations overlap |
| `F(P:tuple(int,int))`, `F(X:int, Y:int)` and `F(:[]int)` | automatic conversion between tuple, arguments and array |
| `comparable` and a unique class / int | unique types and int are subtypes of comparable |
| refinement types with overlapping ranges | can receive the same value (allowed if they do not overlap) |
- It is also not allowed when only the effects differ, only the order of named arguments differs, or only the presence of default values differs. A value with the same name as a function is also not allowed.
- An ordinary class that is not unique does not overlap with comparable, so it can be overloaded with a `comparable` parameter.

### 2. Adding a same-named method in a subclass (official docs)
If a subclass defines a method name that exists in the parent, either give it parameter types distinguishable from all of the parent's overloads, or `<override>` exactly one. When the parent has `F(:base_t)`, adding `F(:derived_t)` for the child type `derived_t` is ambiguous and an error.

### 3. `<suspends>` and non-suspends versions (official docs)
They can share a name if the parameter types differ. However, calling the suspends version directly from a non-suspends function is an error. Start it with `spawn{}`, or make the caller `<suspends>`.
```verse
using { /Verse.org/Simulation }

# A class that shows announcements. Call AnnounceLater and the others from the round code
announcer<public> := class:
    # Version that shows it at once
    Announce<public>(Text:string):void =
        Print(Text)

    # Version that takes a delay and shows it after waiting (the parameter types differ, so it can share the name)
    Announce<public>(Text:string, Delay:float)<suspends>:void =
        Sleep(Delay)
        Print(Text)

    # To call the suspends version from a non-suspends function, start it with spawn
    AnnounceLater<public>(Text:string):void =
        spawn{Announce(Text, 3.0)}
```
(type-checked, v44.00)

### 4. Things that cannot be passed as function values (official docs)
- Overloaded names (which one is undetermined), built-in functions (`Abs`, `Floor`, operators and so on), and extension methods (referenced without calling, like `5.Double`).
- To pass a function as an argument, wrap it in a single ordinary function that is not overloaded.
```verse
using { /Verse.org/Simulation }

# A built-in cannot be a value, so wrap it in an ordinary function that is not overloaded (placed directly in a module)
AbsInt<public>(X:int):int = Abs(X)

# A function that takes a function as an argument
ApplyAll<public>(Xs:[]int, F(:int):int):[]int =
    for (X : Xs):
        F(X)

# The calling class
abs_demo<public> := class:
    Run<public>():void =
        Result := ApplyAll(array{-1, 2}, AbsInt)   # pass the wrapping function, not Abs itself
        Print("{Result.Length} items")
```
(type-checked, v44.00)

### 5. A `void` return discards the value
`F():void = 1` is valid, and the value of the last expression is computed and then discarded (official docs). If only one of the overloads returns `void`, callers can fail to notice that they never receive the result. Keep the return types of overloads the same.

## Anti-patterns
- Lining up a `comparable`-parameter version and concrete-type versions in a generic utility.
- Providing both a version that takes a tuple and one that takes the same elements as separate arguments.
- Trying to pass an overloaded function as a callback.

## Related
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [InheritanceAndOverride](InheritanceAndOverride.md)
- [CompileErrorCodes](CompileErrorCodes.md)
