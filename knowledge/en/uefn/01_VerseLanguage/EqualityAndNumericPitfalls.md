# Pitfalls in comparison, numbers and strings (expressions that compile but always fail)

> Summary: `=` between values of different types compiles but almost always fails at runtime (int vs float, an option vs its contents, different enum types; exceptions are in section 1). There is no implicit conversion, and integer `/` can fail and returns a rational. A string is a UTF-8 byte sequence and Length is a byte count. Refer to this when a condition is "somehow always false" or when handling numbers and strings.
> Applies to: UEFN v43.00 (the exceptions in section 1: v44.10)

## Problem / Background
- A comparison with mismatched types is not an error; the condition silently never holds.
- Arithmetic or assignment mixing int and float is almost always an error, but `*` can mix them, so it is easy to miss.
- Counting Japanese characters with `Length` gives about three times the count.

## Solution
### 1. Comparisons that always fail
| Expression | Result | Correct form |
|---|---|---|
| `0 = 0.0` (int and float) | always fails | match the types (`I * 1.0 = F`) |
| `"5" = 5` | always fails | convert to string or number before comparing |
| `Opt = 42` (`Opt:?int`) | always fails | `Opt? = 42` |
| values of different enum types | never equal | compare within the same enum type |
- It only fails, so it shows up as flow going to the else of an if or elements vanishing in a for. Always check the types on both sides of a comparison.

**Exceptions: pairs that succeed even though the types differ**
- A `rational` that is a whole number and an int (`4 / 2 = 2`), a tuple and an array with the same contents (`(1, 2) = array{1, 2}`), a string and an array of char, and empty arrays, empty options and empty maps of different element types (an empty option also equals `false`).
- Conversely, maps with the same contents but **a different insertion order** fail.
- The full list is in [comparison](../../verse-language/comparison.md); ordering of rationals is in [rational](../../verse-language/rational.md).

When comparing an option with its content, and when comparing your own class by identity:
```verse
using { /Verse.org/Simulation }

# Give <unique> to your own class when you want to compare it by identity
squad<public> := class<unique>:
    Size<public>:int = 4

# A class holding the leader and the current squad. Call Check from the code that needs the test
squad_tracker<public> := class:
    var Leader:?int = false
    var Current:?squad = false

    IsLeader<public>(ID:int)<decides><transacts>:void =
        Leader? = ID      # writing Leader = ID (an option against its content) always fails

    IsCurrentSquad<public>(Candidate:squad)<decides><transacts>:void =
        Current? = Candidate

    # Caller: run the body only when both succeed
    Check<public>(ID:int, Candidate:squad):void =
        if (IsLeader[ID], IsCurrentSquad[Candidate]):
            Print("the leader's squad")
```
(type-checked, v44.00)

### 2. A successful comparison returns its left operand
- `X > 0` returns X on success. You can write validation and return in one line, as in `Check(X:int)<decides>:int = X > 0`. Written as `0 <= X`, what is returned is 0.
- `0 <= V <= 100` is dedicated syntax for "satisfies both"; no `and` is needed for a range check.

### 3. Numeric conversion and arithmetic
- There is no implicit conversion. int -> float is `I * 1.0`. `5 * 2.0` is a float but `5 + 2.0` is an error.
- `Floor` / `Ceil` / `Round` / `Int` from float to int fail on NaN and Inf, so write `Floor[F]` (needs a failure context or `or`).
- `/` between ints fails on division by zero, and on success its type is `rational` (cannot be assigned to an int). To get back an int use the rational versions `Floor(Q)` / `Ceil(Q)` (they do not fail, so parentheses). `Floor` rounds toward negative (`Floor(-5/2)` is -3). `set X /= 2` cannot be used with int.
- Division of a float by zero does not fail and gives Inf. `Sqrt(-1.0)` is NaN, and `ArcSin(2.0)` is clamped into range. Validate input with `X.IsFinite[]`.
- In Verse, `NaN = NaN` succeeds (so NaN can be a map key).
```verse
if (Q := Total / Count):        # fails if Count = 0
    PerPlayer:int = Floor(Q)    # rational -> int
```

### 4. The range of int differs by runtime
On BPVM an int has 64 bits, and a calculation that overflows is a runtime error at that point. On VerseVM an int has arbitrary precision, so the calculation itself does not stop (v44.00 sessions). However, formatting a value beyond 64 bits or passing it to `Mod` is a runtime error there ([verse-language/int](../../verse-language/int.md)).

An int beyond 64 bits cannot be persisted either (-> [Requirements for persistable types and rules for schema changes](PersistableTypeRules.md)). Keep accumulated values within 64 bits. To tell which VM is running, see [Switching "Use Verse VM" and checking which VM ran](../05_Tooling_AIWorkflow/UseVerseVmOption.md).
```verse
AddScore(Current:int, Delta:int):int = Max(0, Min(Current + Delta, 1000000000))
```

An example combining 2 to 4:
```verse
using { /Verse.org/Simulation }

# A class that totals scores. Call Summarize from the code that ends the round
score_math<public> := class:
    MaxScore<public>:int = 1000000000

    # Keep accumulated values within 64 bits
    AddScore<public>(Current:int, Delta:int):int =
        Max(0, Min(Current + Delta, MaxScore))

    # Check the range, then return the value. No and is needed for a range check
    ValidPercent<public>(X:int)<decides><transacts>:int =
        0 <= X <= 100
        X

    # / between ints fails on division by zero and is rational on success. Get back an int with Floor(Q)
    Average<public>(Total:int, Count:int):int =
        if (Q := Total / Count):
            Floor(Q)
        else:
            0

    # float -> int can fail, so call it with [] and give a default with or
    ToWhole<public>(Value:float):int =
        Floor[Value] or 0

    # Caller
    Summarize<public>(Total:int, Count:int, Ratio:float, Goal:float):void =
        PerPlayer := Average(Total, Count)
        Percent := ToWhole(Ratio * 100.0)   # call a function without <transacts> outside conditions and the left of or
        Shown := ValidPercent[Percent] or 0
        # Do not compare int and float with =. Align the types with I * 1.0
        if (PerPlayer * 1.0 = Goal):
            Print("exactly on goal")
        Print("average {PerPlayer} / {Shown}%")
```
(type-checked, v44.00)

### 5. A string is a UTF-8 byte sequence
- `string` is an alias of `[]char`, and a `char` is one byte. `Length` is the byte count (one Japanese character is normally three bytes). Writing character limits, truncation or padding with Length breaks with Japanese.
- Comparison is an exact byte-wise match (case-sensitive, no Unicode normalization).
- `{` and `}` in a string literal are interpolation, so write `\{` and `\}`. `<# ... #>` inside a literal is **stripped** as a comment.
- Only types with a `ToString` in scope can be interpolated (int / float / char / string). For your own type, provide `ToString(X:my_type):string`. `ToDiagnostic()` has an unstable output format, so do not use it for user-facing display.

### 6. Types widen on their own
- If the branches of an if, the elements of an array, or the two sides of `A? or B` have unrelated types, the type is inferred as a common supertype (`comparable` or `any`). Once it is `any`, you cannot compare, use it as a map key or cast it, and cannot get back. If a member-access error appears later, suspect the inferred type and add a type annotation to the variable.
- For generic code keep the type with `X:t where t:type`, not `X:any`.
- A type alias (`player_id := int`) does not create a new type. Mixing up IDs cannot be prevented by the type.
- When passing a value to a `void` parameter, pass the value `false` (or `()`), not the type name `void`. Passing the type name gives the confusing error "expected type `true` but an incompatible type `true`".

### 7. Types that are not comparable cannot be used with `=` or as map keys
- Asset-definition types (such as character definitions) and standard devices such as `chair_device` are not `comparable`. Comparing with `=`, using as a map key, and passing to `Find` are all type errors.
- Fix: put a value that represents the kind (an enum, a small struct for an ID, a class reference) into the definition data and compare that. For a type with no handle such as a device, identify it by another comparable value such as its position. Comparing kinds by string is a last resort (a sign the design should be reconsidered).
- A custom class can be compared by identity if you add `<unique>` (-> [Rules for inheritance, override, super and shadowing](InheritanceAndOverride.md)). You cannot add it to a standard type.
- The result of `/` between integers is a `rational` and cannot be assigned to an int. For a custom decimal formatter and the like, use `Quotient[]` / `Mod[]` (-> [Small idioms for failable expressions](FailableIdioms.md)).

## Anti-patterns
- Comparing an int counter and a float threshold with `=`.
- Comparing an option variable directly with its contents.
- Treating a string's `Length` as a character count.

## Related
- [Requirements for persistable types and rules for schema changes](PersistableTypeRules.md)
- [Rules for inheritance, override, super and shadowing](InheritanceAndOverride.md)
- [Small idioms for failable expressions](FailableIdioms.md)
