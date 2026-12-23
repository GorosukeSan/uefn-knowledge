# Processing time by way of writing in Verse (measured on VerseVM and BPVM)

> Summary: Tables comparing, with `profile`, ways of writing that give the same result. The big differences are searching (a map takes a few hundredths or less of the time of an array), growing an array or string one piece at a time (it can grow with the square of the count), asking the engine every time, and `Print`. Read this when processing is heavy or stutters, or stops with `ErrRuntime_ComputationLimitExceeded`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (`profile` measurements in a live session; items also checked another way are noted in the text)

## Problem / Background
- Ways of writing that look alike can differ in processing time by orders of magnitude. Some even change rank between VerseVM and BPVM.
- The numbers are from live sessions (5 on VerseVM, 2 on BPVM), the median of 7 passes per item. Absolute values depend on server performance, so compare only within the same table.

## Solution

### 1. What to fix first
1. **Use a map for searching.** To find one among 1,000 items: map 404 ns, `Find` on an array 152,056 ns (VerseVM). On BPVM `Find` is 2,541,834 ns, slower than a `for` you write yourself.
2. **Build an array in one go from the result of `for`.** `A := for (X : B, condition) { X }` is proportional to the count.
3. **Do not append one item at a time to an array field of a class.** Build it in a local var and write it once at the end (section 2).
4. **For long strings, make an array and `Join` it.**
5. **Get the player list, characters and positions once outside the loop and reuse them.** Calling `GetPlayers` every time costs about 4 times as much (VerseVM).
6. **Do not leave `Print` in a loop.** One call is 31,020 ns, over 100 times an addition.
7. **For distances, rejecting by the X difference first roughly halves the time.** `DistanceSquared` and `Distance` differ by 20 to 30 percent.

Differences you can ignore: `for` versus indexing (VerseVM), `<computes>` versus `<transacts>`, `case` versus `if` on an `enum`, a succeeding versus a failing if.

Things whose rank changes with the VM: creating a `class` (VerseVM 881 ns / BPVM 9,707 ns), `spawn` (1,417 / 11,191), string comparison (507 / 7,080). On BPVM avoid doing these many times every frame (→ [VerseVmAndBpvm](VerseVmAndBpvm.md)).

An example putting together items 1, 2 and 4:
```verse
using { /Verse.org/Simulation }

# An entry with a number
item_entry<public> := class:
    Id<public>:int = 0
    Label<public>:string = ""

# Startup code calls Build; UI and others use LabelOf / AllLabels
item_catalog<public> := class:
    var Items<private>:[]item_entry = array{}
    var ById<private>:[int]item_entry = map{}

    Build<public>(Count:int):void =
        # Do not append to the field directly: build a local and write it once at the end
        var Local:[int]item_entry = map{}
        for (Index := 1..Count):
            if (set Local[Index] = item_entry{Id := Index, Label := "item {Index}"}) {}
        set ById = Local
        # Build the array in one go from the result of for
        set Items = for (Id -> Entry : Local):
            Entry

    # Look things up by number through a map (orders of magnitude faster than Find on an array)
    LabelOf<public>(Id:int)<reads>:string =
        if (Entry := ById[Id]):
            Entry.Label
        else:
            "none"

    # For long strings, make an array and Join it
    AllLabels<public>():string =
        Labels := for (Entry : Items):
            Entry.Label
        Join(Labels, ", ")
```
(type-checked, v44.10)

### 2. Appending one item at a time can grow with the square of the count
On VerseVM, the time for repeating `set Box.Items += array{I}` on an array field of a class received as an argument:

| Way of writing | 2,000 items | 4,000 items | 8,000 items |
|---|---|---|---|
| Directly on the field, in an ordinary function | 10.8 ms | 42.5 ms | 167.0 ms |
| Calling a function that appends one, repeatedly | 11.8 ms | 43.3 ms | 167.6 ms |
| Copy to a local, append, write back at the end | 0.73 ms | 1.43 ms | 2.78 ms |
| Append the result of `for` once | 0.48 ms | 0.95 ms | 1.84 ms |

For the first two, doubling the count makes the time about 4 times. Verified (v44.00; two ways: `profile` measurements, and calling the same function without `profile` with 64,000 items stopped with `ErrRuntime_ComputationLimitExceeded`).

```verse
# fragment
# NG: grows with the square of the count
for (I := 1..Count) { set Box.Items += array{I} }

# proportional to the count
set Box.Items += for (I := 1..Count) { I }
```

- When the target was created inside that function, and inside a failure context, it was proportional to the count even on VerseVM. The mechanism that decides this is unknown (Unverified). The form that is fast in every case is building a local and writing once at the end.
- The "local `set A += array{X}`" in the tables of section 3 is slow on VerseVM because it appends to a variable outside `profile`. There are forms that are fast when not wrapped (how to use `profile` → [profile](../../verse-language/profile.md)).
- On BPVM, `+=` to a local was proportional to the count. To a field it is slow (32 ms for 4,000 items), but it was not measured with other counts (Partially verified).
- `set A = A + array{X}` grew faster than proportionally on both VMs.

### 3. Measurement tables
The numbers are per iteration and include the empty loop (VerseVM 196 ns, BPVM 440 ns).

#### Empty loop and arithmetic (ns per iteration)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Empty loop | 196 | 440 |
| Add int into a var | 261 | 495 |
| Add float into a var | 263 | 476 |
| Add into a var field of a class | 275 | 1146 |

#### Building an array (ns per iteration)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Make the array from the result of for | 207 | 711 |
| set A += array{X} | 5856 | 1443 |
| set A = A + array{X} | 3909 | 2568 |

#### Collecting only matching items (ns per iteration)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Write it as a for condition | 191 | 962 |
| if inside for, then append | 333 | 1371 |

#### Reading an array (1,000 items, 10 passes)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| for (X : A) | 333 | 653 |
| for (Index -> X : A) | 333 | 650 |
| Read by index A[I] | 341 | 872 |
| var array field with for | 334 | 652 |
| var array field by index | 386 | 1158 |

#### Writing one element (1,000 elements)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| set A[I] = V | 1080 | 3145 |
| set Box.Items[I] = V | 1080 | 3680 |
| Array of structs: rebuild and store | 1541 | 3342 |
| set A[I].Count = V (array of classes) | 1062 | 2865 |

#### Searching 1,000 items
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Look up by map key | 404 | 2219 |
| Find on an array | 152056 | 2541834 |
| Scan all with for | 164090 | 972955 |

#### Writing to a map
| Way of writing | VerseVM | BPVM |
|---|---|---|
| set M[K] = V (new key) | 627 | 3542 |
| set M[K] = V (existing key) | 1081 | 5320 |
| String keys | 1526 | 6505 |
| Add with ConcatenateMaps | 1465 | 3882 |

#### Updating map values (100 items)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Class value: take it out and change a var | 1150 | 5979 |
| Struct value: rebuild and store again | 2463 | 9502 |

#### Joining strings (500 pieces)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Make an array and Join | 1194 | 6002 |
| set S += "{I}," | 5948 | 7742 |
| set S = "{S}{I}," | 2501 | 9080 |

#### Finding near things by distance (1,000 points)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Compare with DistanceSquared | 2199 | 4057 |
| Compare with Distance | 2692 | 5356 |
| Reject by the X difference first | 990 | 1848 |

#### Function calls
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Expression written inline | 288 | 562 |
| `<computes>` function | 433 | 1084 |
| `<transacts>` function | 438 | 1085 |
| `<decides>` function | 500 | 2008 |
| Overridden method | 416 | 1293 |
| Interface method | 416 | 1297 |
| Function value (held in a variable) | 369 | 1139 |

#### Failure and rollback
| Way of writing | VerseVM | BPVM |
|---|---|---|
| if succeeds | 299 | 817 |
| if fails | 300 | 811 |
| Write one var, then fail | 426 | 1290 |
| Write a 1,000-item array, then fail | 441 | 2262 |

#### Branching by kind
| Way of writing | VerseVM | BPVM |
|---|---|---|
| case on an enum | 444 | 2038 |
| if / else if on an enum | 432 | 1968 |
| String comparison | 507 | 7080 |
| Test by class type | 303 | 1270 |

#### Making small things
| Way of writing | VerseVM | BPVM |
|---|---|---|
| tuple | 353 | 687 |
| struct | 738 | 691 |
| class | 881 | 9707 |
| Wrap in an option and unwrap | 374 | 1252 |
| One array | 335 | 1167 |

#### Asking the engine
| Way of writing | VerseVM | BPVM |
|---|---|---|
| GetPlayers once outside and reuse | 517 | 1602 |
| GetPlayers every time | 2049 | 4773 |
| GetFortCharacter every time | 2916 | 4445 |
| Read the character position every time | 2025 | 3267 |

#### Starting concurrency
| Way of writing | VerseVM | BPVM |
|---|---|---|
| Call an ordinary function | 356 | 811 |
| spawn | 1417 | 11191 |
| Signal an event (no waiters) | 427 | 1142 |

#### Formatting and logging
| Way of writing | VerseVM | BPVM |
|---|---|---|
| No string built | 1430 | 1895 |
| Build "{I} {F}" | 4550 | 12925 |
| Print | 31020 | 52915 |

#### Time when the count doubles (ms per run, VerseVM / BPVM)
| Count | `set A += array{X}` | `set A = A + array{X}` | result of for | `set S +=` one char |
|---|---|---|---|---|
| 500 | 0.95 / 0.70 | 0.67 / 0.98 | 0.11 / 0.35 | 0.84 / 2.28 |
| 1000 | 3.13 / 1.38 | 2.10 / 2.17 | 0.20 / 0.69 | 2.84 / 4.56 |
| 2000 | 11.64 / 2.80 | 7.01 / 6.64 | 0.39 / 1.34 | 10.40 / 9.18 |
| 4000 | 43.33 / 5.97 | 23.74 / 25.53 | 0.76 / 2.67 | 40.02 / 18.98 |

#### Appending 4,000 items one at a time: conditions and ways around (ms per run)
| Way of writing | VerseVM | BPVM |
|---|---|---|
| set A += array{X} (local) | 42.51 | 5.94 |
| The same, inside a called function | 1.39 | 6.03 |
| Append to an array field of a class | 42.36 | 32.25 |
| Make 4,000 slots first, then set A[I] = X | 1.41 | 6.22 |
| Including making the slots | 2.17 | 8.74 |
| Put into a map by number, then make an array with for | 3.34 | 18.49 |
| Append for results of 100 at a time with += | 1.42 | 3.07 |
| Append class objects (4,000) | 60.72 | 35.02 |

### 4. The computation limit
`ErrRuntime_ComputationLimitExceeded` appears when Verse processing in one tick takes too long. The editor shows a dialog, and Verse does not run again in that session. Split large work across frames by putting `Sleep(0.0)` in between.

## Anti-patterns
- Drawing a conclusion from measurements on only one VM.
- Not testing with larger counts until `ErrRuntime_ComputationLimitExceeded` appears.
- Assuming the server of a published island gives the same numbers (Unverified).

## Related
- [VerseVmAndBpvm](VerseVmAndBpvm.md)
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [profile](../../verse-language/profile.md)
