# basic_stackable_component.Split

> 要約: 指定した数を分け、split_prefab_type の entity を新しく作って返す。分けられなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Split<override>(Amount:int)<transacts><decides>:entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `split_prefab_type := entity で A(5) を Split[2]` → `fail A=5`
- 片側だけ確認（v44.00 実機）: `split_prefab_type := probe_entity（entity の派生）で A(5) を Split[2]` → `fail A=5`
- 片側だけ確認（v44.00 実機）: `A(3) で Split[3]（全部）/ [4]（多すぎ）/ [0] / [-1]` → `all=ok A=3 more=fail zero=fail neg=fail A=3`

## 仕様
- `A(3)` で `Split[3]`（全量）は成功して `A=3` のまま。`Split[4]`（多すぎ）・`Split[0]`・`Split[-1]` は失敗（UEFN 実機の記録: `all=ok A=3 more=fail zero=fail neg=fail`。プレハブ未設定の状態）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 全量なら自分が返る、そうでなければ新しい entity が返る
IsWhole(S:stackable_component, Amount:int)<transacts><decides>:void =
    Taken := S.Split[Amount]
    Taken = S.Entity
```
