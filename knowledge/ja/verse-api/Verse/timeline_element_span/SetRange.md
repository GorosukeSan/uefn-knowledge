# timeline_element_span.SetRange

> 要約: 区間の BeginTime と EndTime をまとめて設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
# Called to modify the timeline's range by assigning its begin and end times.
SetRange<native><public>(NewBeginTime:float, NewEndTime:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_ability_timeline_element_span{} の既定値と SetRange(1,3) / SetRange(5,2)（逆順）` → `default=(0.000000,Inf) set(1,3)=(1.000000,3.000000) set(5,2)=(5.000000,2.000000)`
- 片側だけ確認（v44.00 実機）: `別の作り方: SetRange を使わず、初期化（BeginTime := 5, EndTime := 2 と 7, -3）で逆順・負の値を入れる` → `archetype(5,2)=(5.000000,2.000000) | archetype(7,-3)=(7.000000,-3.000000)`
- 片側だけ確認（v44.00 実機）: `境界の入力と別の派生クラス: 同じ値 (3,3)、負の逆順、Inf と -Inf、別の派生クラス fort_ability_attribute_modifier_span の逆順` → `equal=(3.000000,3.000000) negativeReversed=(-3.000000,-5.000000) InfReversed=(Inf,-Inf) | other subclass (attribute_modifier_span) SetRange(5,2)=(5.000000,2.000000)`

## 仕様
- UEFN 実機の記録: `SetRange(1, 3)` → `(1, 3)`、続けて `SetRange(5, 2)`（逆順）→ `(5, 2)`。逆順を入れても失敗せず、値は入れ替えられない。
- UEFN 実機の記録: 同じ値 `(3, 3)`、負の逆順 `(-3, -5)`、`(Inf, -Inf)` もそのまま。別の派生クラス（属性変更の区間）でも `SetRange(5, 2)` は `(5, 2)`。
- 初期化で入れた値と同じ結果になる（UEFN 実機の記録: アーキタイプで `(5, 2)` / `(7, -3)`）。`SetRange` を通さなくても入る。

## 注意点
- 逆順（BeginTime > EndTime）の SetRange(5,2) も失敗せず、そのまま設定される。

## 例
```verse
using { /Verse.org/Timeline }

Reset(S:timeline_element_span):void =
    S.SetRange(0.0, 2.0)
```
