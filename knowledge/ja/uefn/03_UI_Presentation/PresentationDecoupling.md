# ロジックと見た目の分離（scene_event で「変わった」を伝える）

> 要約: HUDやメッシュの作りを変えるたびにゲームロジックまで直すことにならないように、`scene_event`で「変わった」とだけ伝える作り方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 宣言は公式ドキュメント（digest の宣言）、挙動と設計の助言は未検証

## 何が困るのか

ロジック側が`Controllers[P].HudWidget.Panel.Update(...)`のようにHUDの奥まで直接たどっていると、UIの構造を少し変えただけで、あちこちが壊れてしまいます。また、ロジックのcomponentがメッシュやマテリアルの名前を知っていると、別の見た目で使い回すこともできません。

そこで、ロジックは`scene_event`を`SendDown`して「変わった」と伝えるだけにして、受け取った側が`OnReceive`で見た目を決める形にします。

## 作り方
### 1. ロジックは自分のentityへ「変わった」イベントを送るだけ

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

life_changed_event<public> := class(scene_event):
    Remaining<public>:float
    Visible<public>:logic

# ロジック側: 見た目を知らず、自分の entity へ流すだけ。残りの値が変わったときに、ほかの機能が呼ぶ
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

ロジック側のlife_logic_componentは、`life_changed_event{Remaining, Visible}`を自分のentityへ流しているだけです。メッシュもマテリアルも知りません。色を変えたり目印を出したりするのは、同じentityに付けた見た目のcomponent（`*_visual_component`）の仕事です。

見た目の側は、毎回塗り直さずに間引いています。塗り直すのは値が一定以上（例では5%）変わったときだけ、見え隠れは切り替わったときだけにするのがオススメです。見た目側で作った目印があれば、1つのまとめ役entityの下に置いて、`OnEndSimulation`でまとめて消します。

`scene_event`はinterfaceなので、イベントはclassで作ります。structでは継承できません。同じentityに受け手が複数いる場合は、`OnReceive`で`false`を返して、イベントを消費しないようにします。

コードに出てくる`scene_event`、`OnReceive<override>(SceneEvent:scene_event):logic`、`SendDown(SceneEvent:scene_event):logic`は、digest（v43.00）にある宣言のとおりです。

### 2. プレイヤー単位の機能どうしは「同じプレイヤーのviewへのイベント」でつなぐ

たとえば、常に動いているプレイヤーの機能（ロジック）、HUD、プレイヤーに付くVFXを、それぞれ別のentityやcomponentに置きます。ロジックがプレイヤー用スロットの下へイベントを流して、HUDとVFXのviewがそれぞれ受け取る形です。お互いを直接参照しなくて済みます。

### 3. UI → ゲーム方向も番号やイベントだけにする

逆にUIからゲームへ伝えるときも、「何番のボタンが押された」「どのモードが選ばれた」だけを送ります。番号がどの実体を指すのか、選択をどう確定するのか（先に決めた人の選択で決まる、停止で選択を消すなど）は、ゲーム側のcomponentに持たせます。

UIの構造に依存する呼び出しは、`SetCountdownLocked(Player, Locked)`のようなプレイヤーcontrollerのメソッドにまとめておきましょう。

## やってしまいがちなこと

次のような書き方をしていると、見た目を変えるたびにロジックまで直すことになります。

- ManagerからUI部品を直接たどって書き換えています
- ロジックのcomponentに`@editable`のマテリアルやメッシュを持たせています
- 値が変わるたびに、毎回塗り直しています

## 確認したこと
- 公式ドキュメント（digest v43.00の宣言）: `scene_event`、`OnReceive`、`SendDown`の宣言。
- 未検証: 見た目の更新を間引くことと、目印をまとめて消すことは設計上の助言や元の実装の記録で、実機では確かめていません。
- 未検証: `OnReceive`が`false`を返すとイベントが消費されないことは、元の実装がその形だったという記録だけで、実機では確かめていません。

## 関連
- [UIStateSynchronization](UIStateSynchronization.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
