# classifiable_subset

> Summary: A set that holds things of different types and lets you ask by type whether something is in it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
It fits things whose kinds are classes, such as items or buffs. You can also search an array by casting in a `for`, but here it is one line: `Contains[sword]`.

It is `@experimental`, so you cannot use it in a published island. There, do the same with an array and a `for`.

## How to use it
Pass an array to `MakeClassifiableSubset`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

weapon := class<castable>{}
sword := class(weapon){}
bow := class(weapon){}

ShowWeapons():void =
    Owned := MakeClassifiableSubset(array{sword{}, sword{}})
    Found := MakeClassifiableSubset(array{bow{}})
    # Combine the two sets
    All := Owned + Found
    if (All.ContainsAll[array{sword, bow}]):
        Print("has both sword and bow")
```

Derived classes count too. If `sword` inherits from `weapon`, `Contains[weapon]` also finds it.

## Behavior and notes
- You cannot change its contents. To add something, make a new set with `+`.
- With an empty array, `ContainsAll[]` succeeds and `ContainsAny[]` fails (v44.00).

## Declaration
```verse
@experimental
# A `classifiable_subset` is a container that holds a set of elements. A classifiable_subset can hold multiple elements of the same type.
classifiable_subset<native><public>(element_type:type) := class<final><computes><internal>:
    (/Verse.org/Verse/classifiable_subset:)Verse_classifiable_subset_Variance<private>():tuple(element_type, element_type, element_type) = external {}

    # Temporary function for constraining variance correctly.
    CovarianceConstraint<protected>():?element_type = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Contains` (extension) | Succeeds if it holds something of that type or a derived one |
| `ContainsAll` (extension) | Succeeds if every given type is present |
| `ContainsAny` (extension) | Succeeds if any given type is present |
| `FilterByType` (extension) | Returns a new set with only the things of that type |

## Related
- [tag_view](../tag_view/README.md)
