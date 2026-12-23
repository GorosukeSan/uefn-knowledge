# occupancy_component.Occupy

> 要約: NewOccupant でこの component を占有する。無効、またはすでに占有されているときは失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
Occupy<final><public>(NewOccupant:entity)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X で Occupy → Y で Occupy（2 回目） → 自分の entity で Occupy` → `now[en=t can=t occupant=some] occ1=ok after[en=t can=t occupant=some] occ2=fail self=fail`

## 仕様
- 実機: `Occupy` で `OccupiedEvent` が 1 回、相手の component は自分自身。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Sit(Seat:occupancy_component, Who:entity)<transacts>:void =
    # 無効、またはすでに占有されていると失敗する
    if (Seat.Occupy[Who]):
        Print("seated")
    else:
        Print("seat unavailable")
```
