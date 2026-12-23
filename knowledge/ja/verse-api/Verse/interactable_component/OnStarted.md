# interactable_component.OnStarted

> 要約: Start が CanInteract を通った後に呼ばれる（上書きして独自のインタラクトを作る）。失敗すると Start も失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnStarted を上書きして StartedEvent だけ送る → Start の結果・呼ばれた回数・イベント` → `start=ok calls=1 started=1 succeeded=0 canceled=0`
- 片側だけ確認（v44.00 実機）: `上書きした OnStarted が失敗する → Start の結果・呼び出し回数（巻き戻るか）・イベント` → `start=fail calls=0 started=0 succeeded=0 canceled=0`

## 仕様
- 失敗すると `Start` も失敗し、`OnStarted` の中で行った変更は巻き戻る（UEFN 実機の記録: `start=fail calls=0 started=0`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalSucceedEvent(Agent)
```
