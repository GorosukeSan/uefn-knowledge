# objective.OnDeactivate

> 要約: この目標が停止したときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when this objective stops.
OnDeactivate<native><native_callable><protected>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → Deactivate で呼ばれる関数の順` → `log=[OnActivate(state=Active),OnDeactivate(state=Inactive)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ondeactivate_example := class(objective):
    # 停止されたときに呼ばれる
    OnDeactivate<override>()<transacts>:void =
        Print("objective stopped")
```
