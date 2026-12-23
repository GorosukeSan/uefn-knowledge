# stackable_component.Split

> 要約: 指定した数を分けて新しい entity を作る（basic_stackable は split_prefab_type のプレハブで作る）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Split<native_callable><public>(Amount:int)<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレハブ未設定の basic_stackable(5) で Split[2]` → `fail A=5`

## 仕様
- プレハブ未設定の `basic_stackable_component`（5 個）で `Split[2]` は失敗し、`StackSize` は 5 のまま（UEFN 実機の記録: `fail A=5`）。失敗すると変更は巻き戻る。
- 基底の抽象宣言には `Amount` の範囲の規則が書かれていない。0・負・多すぎる値の扱いは派生の実装（→ `basic_stackable_component.Split`。プレハブ未設定の実機では、全量を除きどれも失敗した）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 2 個取り出して、取り出せたら元と同じ親に追加する
TakeTwo(S:stackable_component):void =
    if (Taken := S.Split[2], Parent := S.Entity.GetParent[]):
        Parent.AddEntities(array{Taken})
```
