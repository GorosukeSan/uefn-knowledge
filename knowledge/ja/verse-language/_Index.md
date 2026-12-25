# Verse の文法 — 目次

Verse の言語そのもの（型・構文・指定子・演算子）を 1 ページ 1 項目でまとめた。設計やハマりどころは [01 Verse 言語](../uefn/01_VerseLanguage/_Index.md)、標準の型と関数は [Verse API リファレンス](../verse-api/README.md)。

## 数値
- [int](int.md) — int
- [float](float.md) — float
- [Inf](Inf.md) — Inf
- [NaN](NaN.md) — NaN（数でない float）
- [rational](rational.md) — rational（整数の割り算の結果）
- [arithmetic](arithmetic.md) — 四則演算と複合代入
- [comparison](comparison.md) — 比較（= <> < <= > >=）

## 制御構文
- [if](if.md) — if
- [then_else](then_else.md) — then / else
- [for](for.md) — for
- [loop](loop.md) — loop（繰り返し）
- [break](break.md) — break
- [continue](continue.md) — continue
- [case](case.md) — case
- [block](block.md) — block
- [do](do.md) — do
- [defer](defer.md) — defer
- [profile](profile.md) — profile（処理時間をログに出す）
- [return](return.md) — return

## 失敗・論理・変数
- [failure](failure.md) — 失敗・decides・ロールバック
- [logic](logic.md) — logic（logic 型、`and` / `or` / `not`、`X?`）
- [not](not.md) — not
- [and](and.md) — and
- [or](or.md) — or
- [effects](effects.md) — エフェクト指定子
- [var](var.md) — var
- [set](set.md) — set
- [let](let.md) — let（アーキタイプの中の一時的な値）
- [local](local.md) — local（`(local:)` 修飾子）

## データ型
- [string](string.md) — string
- [char](char.md) — char / char32
- [message](message.md) — message（翻訳できる文章の型）
- [array](array.md) — array
- [map](map.md) — map（`[k]v`）
- [weak_map](weak_map.md) — weak_map
- [option](option.md) — option（`?t`）
- [tuple](tuple.md) — tuple
- [generator](generator.md) — generator

## 型に関する言葉
- [type](type.md) — type（型を表す型）
- [subtype](subtype.md) — subtype（「どの型か」を値として持つ型）
- [where](where.md) — where
- [any](any.md) — any
- [comparable](comparable.md) — comparable
- [void](void.md) — void
- [false_true](false_true.md) — false / true

## 並行処理
- [spawn](spawn.md) — spawn
- [sync](sync.md) — sync
- [race](race.md) — race
- [rush](rush.md) — rush
- [branch](branch.md) — branch

## エフェクト指定子
- [suspends](suspends.md) — suspends
- [decides](decides.md) — decides
- [transacts](transacts.md) — transacts
- [reads](reads.md) — reads
- [writes](writes.md) — writes
- [allocates](allocates.md) — allocates
- [computes](computes.md) — computes
- [converges](converges.md) — converges
- [predicts](predicts.md) — predicts（クライアント側の予測実行）

## アクセス指定子
- [public](public.md) — public
- [internal](internal.md) — internal
- [protected](protected.md) — protected
- [private](private.md) — private
- [scoped](scoped.md) — scoped
- [epic_internal](epic_internal.md) — epic_internal

## 定義
- [class](class.md) — class
- [struct](struct.md) — struct
- [interface](interface.md) — interface
- [enum](enum.md) — enum
- [module](module.md) — module（名前空間）
- [using](using.md) — using
- [external](external.md) — external
- [archetype](archetype.md) — archetype
- [constructor](constructor.md) — constructor
- [named_argument](named_argument.md) — 名前付き引数（`?Name`）
- [super](super.md) — super
- [self](self.md) — Self
- [of](of.md) — of（`関数 of 引数`）
- [at](at.md) — at

## class などの指定子
- [abstract](abstract.md) — abstract
- [final](final.md) — final
- [final_super](final_super.md) — final_super
- [concrete](concrete.md) — concrete
- [unique](unique.md) — unique
- [castable](castable.md) — castable
- [persistable](persistable.md) — persistable（保存できる型）
- [override](override.md) — override
- [native](native.md) — native（エンジン側に本体がある宣言）
- [native_callable](native_callable.md) — native_callable（エンジンから呼ばれる関数）
- [localizes](localizes.md) — localizes（翻訳対象の message を作る）
- [open_closed](open_closed.md) — enum<open> / enum<closed>

## 属性（@）
- [editable](editable.md) — @editable
- [available](available.md) — @available
- [experimental](experimental.md) — @experimental
- [deprecated](deprecated.md) — @deprecated
- [import_as](import_as.md) — @import_as
