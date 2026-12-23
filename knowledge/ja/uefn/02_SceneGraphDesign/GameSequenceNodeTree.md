# entity の木で作るステートマシン（sequence → node → transition → condition）と起動合図

> 要約: ゲームの段階ごとにスポナーやHUDを入り切りしたいけれど、各機能に段階を知らせたくない、という場合の、entityの木で作るステートマシンです。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

スポナー、カウントダウン、HUD、入力といった機能は、ゲームの段階に合わせて入り切りしたくなります。ただ、各機能が段階を知ってしまうと、結び付きが強くなります。条件を毎フレーム評価するのも無駄が多いです。

そこで、ゲームの流れをentityの階層で表します。nodeに入ると配下へ「起動」、出ると「停止」をSendDownして、配下の機能はその間だけ動きます。条件は変化したときにSendUpで知らせるので、ポーリングはしません。モードを足すのも流れを変えるのも、Verseを直さずにできます。

## 組み立て方

### 1. 起動と停止の合図は2種類だけ
配下へSendDownするのは`activated_event` / `deactivated_event`です（nodeの入退場はその派生にします）。どの機能も、「起動の合図が届く場所に置く」という置き方になります。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 起動・停止の合図（自作。node 側の入退場の型はここでは省略して直接送る）
activated_event<public> := class(scene_event){}

deactivated_event<public> := class(scene_event){}

# 起動中だけ動く機能（Countdown など）の component
countdown_feature_component<public> := class<final_super>(component):
    StartEvent:event() = event(){}
    StopEvent:event() = event(){}

    Work()<suspends>:void =
        Sleep(Inf)

    OnSimulate<override>()<suspends>:void =
        loop:
            StartEvent.Await()
            race:
                Work()
                StopEvent.Await()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (activated_event[SceneEvent]) then StartEvent.Signal()
        else if (deactivated_event[SceneEvent]) then StopEvent.Signal()
        false

# 送る側（node）: 入るときと出るときに配下へ SendDown する
node_component<public> := class<final_super>(component):
    Enter():void =
        Entity.SendDown(activated_event{})

    Exit():void =
        Entity.SendDown(deactivated_event{})
```
（型チェック済み・v44.00）

カウントダウンのような機能は、起動の合図を待って動き始め、停止の合図が来たらraceで止まります。

### 2. 木の形
```
Sequence (sequence_component)          ← ラウンド開始で RunSequence、終了で停止
├─ Node_Lobby (node_component)
│  ├─ Countdown (countdown_component)  ← 起動中だけ動く機能
│  └─ ToPlay (transition_component, Target=Node_Play, Priority=0)
│     └─ Cond (countdown_finished_condition)   ← 直下に条件 1 つ
└─ Node_Play (node_component)
   └─ Spawner ...
```

nodeは、Enterのあとに`defer: Exit(Reason)`を置いて、出るときの処理が必ず通るようにします。評価は、子のtransitionの準備ができてから始め、同時に満たした場合はPriorityで選びます。

結果は`result(transition_result, node_error)`で返して、nodeが見つからないような場合はFailedにします。また、nodeから次のnodeへ移る間には`Sleep(0.0)`を挟みます。

### 3. 条件のcomponent
基底が持つのは、`IsSatisfied()<decides><transacts>`と`NotifyChanged()`（SendUp）だけです。組み合わせの部品は`condition_all`と`condition_any`で、子がないときallは満たした扱い、anyは満たさない扱いになります。

具体的な条件は、判定の材料を持っている機能の条件用Kitに置きます。やることは、関係するイベントを`OnReceive`で受けて、`NotifyChanged`を呼ぶだけです。

### 4. モード選択も木で表す
モード選択のcomponentは入力を持たず、UIのボタンが`Select(Mode:entity)`を呼びます。起動していないときや、もう決まっているときは無視してあげます。

決まったらmode_changedを全体に知らせて、停止のときに選択を消します。分岐は、遷移の下に置く「モード選択済み条件（Mode := entity）」で行います。モードを増やしたい場合は、entityを足すだけです。

## やりがちな失敗
機能の側が「今どの段階か」をenumで問い合わせて、自分で判断してしまうことです。条件を毎フレームポーリングするのも避けましょう。

## 確認したこと
- 型チェック済み（v44.00）: 1のコード。
- 未検証: このページは設計パターンです。API名はv43.00のdigestの宣言と照合しています。

## 関連
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
