# Verse language items — index

The Verse language itself (types, syntax, specifiers, operators), one item per page. For design and pitfalls see [01 Verse language](../uefn/01_VerseLanguage/_Index.md); for the standard types and functions see the [Verse API reference](../verse-api/README.md).

## Numbers
- [int](int.md) — int
- [float](float.md) — float
- [Inf](Inf.md) — Inf
- [NaN](NaN.md) — NaN (not-a-number float)
- [rational](rational.md) — rational (the result of integer division)
- [arithmetic](arithmetic.md) — Arithmetic
- [comparison](comparison.md) — Comparison (= <> < <= > >=)

## Control flow
- [if](if.md) — if
- [then_else](then_else.md) — then / else
- [for](for.md) — for
- [loop](loop.md) — loop
- [break](break.md) — break
- [continue](continue.md) — continue
- [case](case.md) — case
- [block](block.md) — block
- [do](do.md) — do
- [defer](defer.md) — defer
- [profile](profile.md) — profile (logging elapsed time)
- [return](return.md) — return

## Failure, logic and variables
- [failure](failure.md) — Failure, decides and rollback
- [logic](logic.md) — logic (the logic type, `and` / `or` / `not`, `X?`)
- [not](not.md) — not
- [and](and.md) — and
- [or](or.md) — or
- [effects](effects.md) — Effect specifiers
- [var](var.md) — var
- [set](set.md) — set
- [let](let.md) — let (intermediate values inside an archetype)
- [local](local.md) — local (the `(local:)` qualifier)

## Data types
- [string](string.md) — string
- [char](char.md) — char / char32
- [message](message.md) — message (the type for translatable text)
- [array](array.md) — array
- [map](map.md) — map (`[k]v`)
- [weak_map](weak_map.md) — weak_map
- [option](option.md) — option (`?t`)
- [tuple](tuple.md) — tuple
- [generator](generator.md) — generator

## Type words
- [type](type.md) — type (the type of types)
- [subtype](subtype.md) — subtype (types held as values)
- [where](where.md) — where
- [any](any.md) — any
- [comparable](comparable.md) — comparable
- [void](void.md) — void
- [false_true](false_true.md) — false / true

## Concurrency
- [spawn](spawn.md) — spawn
- [sync](sync.md) — sync
- [race](race.md) — race
- [rush](rush.md) — rush
- [branch](branch.md) — branch

## Effect specifiers
- [suspends](suspends.md) — suspends
- [decides](decides.md) — decides
- [transacts](transacts.md) — transacts
- [reads](reads.md) — reads
- [writes](writes.md) — writes
- [allocates](allocates.md) — allocates
- [computes](computes.md) — computes
- [converges](converges.md) — converges
- [predicts](predicts.md) — predicts (client-side prediction)

## Access specifiers
- [public](public.md) — public
- [internal](internal.md) — internal
- [protected](protected.md) — protected
- [private](private.md) — private
- [scoped](scoped.md) — scoped
- [epic_internal](epic_internal.md) — epic_internal

## Definitions
- [class](class.md) — class
- [struct](struct.md) — struct
- [interface](interface.md) — interface
- [enum](enum.md) — enum
- [module](module.md) — module (namespace)
- [using](using.md) — using
- [external](external.md) — external
- [archetype](archetype.md) — archetype
- [constructor](constructor.md) — constructor
- [named_argument](named_argument.md) — Named parameters (`?Name`)
- [super](super.md) — super
- [self](self.md) — Self
- [of](of.md) — of (`Function of Argument`)
- [at](at.md) — at

## Class and member specifiers
- [abstract](abstract.md) — abstract
- [final](final.md) — final
- [final_super](final_super.md) — final_super
- [concrete](concrete.md) — concrete
- [unique](unique.md) — unique
- [castable](castable.md) — castable
- [persistable](persistable.md) — persistable (types that can be saved)
- [override](override.md) — override
- [native](native.md) — native (declarations implemented by the engine)
- [native_callable](native_callable.md) — native_callable (functions called by the engine)
- [localizes](localizes.md) — localizes (creating translatable messages)
- [open_closed](open_closed.md) — enum<open> / enum<closed>

## Attributes (@)
- [editable](editable.md) — @editable
- [available](available.md) — @available
- [experimental](experimental.md) — @experimental
- [deprecated](deprecated.md) — @deprecated
- [import_as](import_as.md) — @import_as
