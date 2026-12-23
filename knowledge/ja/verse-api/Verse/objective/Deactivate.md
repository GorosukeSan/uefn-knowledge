# objective.Deactivate

> 要約: この目標を停止する。実行中でないときはエラーを返し、それ以外では `CanDeactivate` が返したエラーを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
Deactivate<native><final><public>()<transacts>:result(void, []objective_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `未開始で Deactivate → Activate してから Deactivate` → `whileInactive=error(engine;) afterActivate=ok state=Inactive log=[OnActivate(state=Active),OnDeactivate(state=Inactive)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Stop(O:objective)<transacts>:logic =
    R := O.Deactivate()
    # 実行中でなければエラーになる
    if (R.GetSuccess[]):
        true
    else:
        false
```
