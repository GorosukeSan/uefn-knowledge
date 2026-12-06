# ロジックと見た目の分離（scene_event で「変わった」を伝える）

> 要約: ゲームロジックの component が見た目（メッシュ・マテリアル・HUD・VFX）を直接知らないようにする構成。`scene_event` の `SendDown` / `OnReceive` で状態変化だけを流し、見た目は受け手の component が決める。見た目の差し替え・再利用が楽になり、UI 構造の変更で各所が壊れなくなる。
> 対象: UEFN v43.00 ／ 確かさ: 宣言は公式ドキュメント（digest の宣言）、挙動と設計の助言は未検証

## 問題 / 背景
- ロジック側が HUD の内部構造（`Controllers[P].HudWidget.Panel.Update(...)` のような深い参照）を直接たどると、UI の構造を変えたときに各所が壊れる。
- ロジック component がメッシュ・マテリアル名を知っていると、別の見た目で再利用できない。

## 解決策

### 1. ロジックは自分の entity へ「変わった」イベントを送るだけ
- ロジック component は `life_changed_event{Remaining, Visible}` のような状態変化イベントを自分の entity へ `SendDown` するだけ。
- 同じ entity に付けた見た目 component（`*_visual_component`）が受けて、色を変える・目印を出す等を行う。ロジックはメッシュもマテリアルも知らない。
- 見た目の更新は間引く: 塗り直しは値が一定以上（例 5%）変わったときだけ、見え隠れは切り替わったときだけ（未検証: 設計上の助言）。
- 見た目側で作った目印は 1 つのまとめ役 entity の下に置き、`OnEndSimulation` でまとめて消す（未検証: 元の実装での設計の記録）。
- `scene_event` は interface なので、イベントは class で実装する（struct では継承できない）。
- 同じ entity に複数の受け手がいるなら、`OnReceive` は `false` を返してイベントを消費しない（未検証: 元の実装がイベントを消費しない形だったという記録で、`false` の挙動そのものは実機で確かめていない）。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

life_changed_event<public> := class(scene_event):
    Remaining<public>:float
    Visible<public>:logic

# ロジック側: 見た目を知らず、自分の entity へ流すだけ。誰かが残りの値が変わったときに呼ぶ
life_logic_component<public> := class<final_super>(component):
    NotifyLife<public>(Remaining:float):void =
        Entity.SendDown(life_changed_event{Remaining := Remaining, Visible := true})

# 見た目側: 同じ entity に付ける。Remaining は 0〜1 なので、0.05（5%）以上変わったときだけ塗り直す
life_visual_component<public> := class<final_super>(component):
    var LastShown:float = -1.0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := life_changed_event[SceneEvent], Abs(E.Remaining - LastShown) >= 0.05):
            set LastShown = E.Remaining
            Repaint(E.Remaining)
        false

    Repaint(Value:float):void = {}
```
- `scene_event` は interface、`OnReceive<override>(SceneEvent:scene_event):logic`、`SendDown(SceneEvent:scene_event):logic` は digest（v43.00）の宣言。

### 2. プレイヤー単位の機能どうしは「同じプレイヤーの view へのイベント」でつなぐ
- 例: 常時動くプレイヤー機能（ロジック）、HUD、プレイヤーに付く VFX を別々の entity / component に置く。
- ロジックはプレイヤー用スロットの下へイベントを流し、HUD と VFX の view がそれぞれ受ける。互いに直接参照しない。

### 3. UI → ゲーム方向も番号やイベントだけにする
- UI は「何番のボタンが押された」「どのモードが選ばれた」だけを送る。番号 → 実体の対応、選択の確定（先に決めた人の選択で決まる、停止で選択を消す等）はゲーム側 component が持つ。
- UI 構造に依存する呼び出しは、プレイヤー controller のメソッド（例: `SetCountdownLocked(Player, Locked)`）にまとめる。

## アンチパターン
- Manager から UI 部品を直接たどって書き換える。
- ロジック component に `@editable` のマテリアルやメッシュを持たせる。
- 値が変わるたびに毎回塗り直す。

## 関連
- [UIStateSynchronization](UIStateSynchronization.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
