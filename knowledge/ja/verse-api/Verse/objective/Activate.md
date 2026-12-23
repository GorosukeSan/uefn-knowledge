# objective.Activate

> 要約: この目標を開始する。すでに実行中か、型が開始を拒むときはエラーを返し、それ以外では `CanActivate` が返したエラーを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
Activate<native><final><public>()<transacts>:result(void, []objective_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `新しい objective で Activate を 2 回 → result・State・呼ばれた関数・イベント回数` → `before=Inactive first=ok second=error(engine;) state=Active log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
- 片側だけ確認（v44.00 実機）: `Activate → Complete の後にもう一度 Activate` → `activate=ok complete=ok activateAfterComplete=error(engine;) state=Complete log=[OnActivate(state=Active),OnComplete(succeed,state=Complete)]`

## 例
```verse
using { /Verse.org/Progression }
Start(O:objective)<transacts>:logic =
    R := O.Activate()
    if (R.GetSuccess[]) then true else false
```
