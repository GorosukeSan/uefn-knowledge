# objective.OnActivate

> 要約: この目標が開始されたときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when this objective starts.
OnActivate<native><native_callable><protected>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate で OnActivate が呼ばれるか（呼ばれた時の State も）` → `activate=ok log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onactivate_example := class(objective):
    # 開始されたときに呼ばれる
    OnActivate<override>()<transacts>:void =
        Print("objective started")
```
