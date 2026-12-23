# Perception API（Scene Graph の視覚・聴覚・触覚。v44.00 では experimental）

> 要約: NPCの「見る・聞く・触れる」を距離計算で自作している人向けに、Perception APIの使い方と、検出されない条件やv44.00の破壊的な変更を紹介します。experimentalなので、使った島は公開できません。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（perception-with-scene-graph と v43.10・v44.00 のリリースノート。実機では確かめていない）

## 何ができるのか

NPCの「見る・聞く・触れる」を自前の距離計算で書くと、感覚ごとに作り直しになります。Perception APIは、どの感覚も同じ形で扱えるようにしたものです。自作の感覚も、同じ形で足せます。

`/Verse.org/Perception`は、「感じられる側のemitter component」と「感じる側のdetector component」の組でできています。そこにフィルター付きの購読と、共通のイベント`sense_detection_event`が加わります。標準で視覚・聴覚・触覚があります。

v43.10で新しく追加された、experimentalの機能です。同じ範囲を自分で実装する方法は、[CustomNpcPerception](CustomNpcPerception.md)にあります。

## 使い方

### 1. 部品と流れ

まず言葉を整理します。**emitter**は感じられる側のcomponentで、たとえば`sight_emitter_component`です。**detector**は感じる側のcomponentで、**receiver**はdetectorに購読したentityです。

**represented entity**は、検出された「本体」を表します。普通はemitter自身のentityです。持っている銃が持ち主として扱われる、のように別のentityも指せます。

流れは、「detectorにフィルター付きで購読する → 検出が起きるとイベントが来る」だけです。detectorは購読されるまで何もしません。emitterは、そのentityがシーンに入ったときに登録されます。

届くイベントは`sense_detection_event`の派生で、`DetectedEntity`と`DetectionState`を持っています。`DetectionState`は、**Active（検出が始まった）/ Inactive（終わった）/ Instant（一瞬だけ）**の3つです。`sense_detection_state`はopenなenumなので、`case`には`_`の節が必要です。

使い方は次の3通りです。

- 標準の感覚をそのまま使う
- `spatial_sense_emitter` / `spatial_sense_detector`を実装して空間の感覚を自作し、`RegisterEmitter[]` / `RegisterDetector[]`で登録する
- 感覚を全部自作して、購読者へ`SendDown`する

### 2. サンプル: 視覚を購読して受け取る

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Perception }
using { /Verse.org/Verse }

# 目の entity に付ける。sight_detector_component を作って購読し、結果を自分で受け取る
watcher_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Detector := sight_detector_component:
            Entity := Entity
            HalfAngle := 0.8
            Range := 2000.0
        Entity.AddComponents(array{Detector})
        set Subscription = option{Detector.Subscribe(Entity, AnySight)}

    OnEndSimulation<override>():void =
        if (S := Subscription?):
            S.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    AnySight(Event:sight_detection_event)<decides><reads>:void = {}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent], Seen := Sight.DetectedEntity.GetEntity[]):
            case (Sight.DetectionState):
                sense_detection_state.Active => Print("seen")
                sense_detection_state.Inactive => Print("lost")
                _ => {}
        false
```
（型チェック済み・v44.10）

これは見る側のコードです。`sight_detector_component`を作って付け、購読して結果を自分で受け取っています。`Subscribe`の1つ目の引数が受け手のentity、2つ目がフィルターで、成功したイベントだけが届きます。

見られる側のentityには、`sight_emitter_component`を付けておいてください。

### 3. 検出が成立する条件

**2つの点は、互いを検出しません。** 検出は、片方の点がもう片方の体積の中に入ると起きます。そのため聴覚と自作の空間の感覚では、少なくとも片側にメッシュが必要です。

聴覚と自作の感覚では、`mesh_component`が無いentityは点、有るentityは体積として扱われます。触覚は、detector側も触られる側も**衝突するメッシュ**が必要です。視覚はメッシュが要りません。

### 4. 視覚（`sight_emitter_component` / `sight_detector_component`）

`Range`の範囲と`HalfAngle`の角度で決まる円錐が、見える範囲です。この中にemitterが入って視線が通ると**Active**になり、出たり遮られたりすると**Inactive**になります。

`HalfAngle`（ラジアン）と`Range`（cm）には**デフォルト値がありません**。Verseで作るときは必ず渡してください。

ActiveからInactiveになる前に足す余裕の`HysteresisAngle`と`HysteresisRange`、内側を検出しない`NearClipRadius`は、デフォルトが0です。

`HalfAngle`の上限は、v44.00で`pi/2`から`pi`になりました。`pi/2`を超えると、円錐が検出器の後ろまで回ります。以前は`pi/2`に丸められていたので、大きい値を入れていた場合は視野が広がります。

### 5. 聴覚（`hearing_emitter_component` / `hearing_detector_component`）

聞こえ方は2種類あります。受動は、`PassiveEmissionEnabled`がtrueのemitterが、重なっているdetectorに聞こえ続ける形です。重なり始めでActive、離れるとInactiveになります。

パルスは、`Emit(hearing_data)`を呼んだ瞬間に重なっている全detectorへ、Instantを1回送ります。受動がfalseでも使えます。

detectorは`mesh_component`のあるentityに置きます。そのメッシュの形が、そのまま聞こえる範囲です。重なりだけのコリジョンプリセットで足ります。

`PassiveEmissionLoudness`にはデフォルト値がありません。`PassiveEmissionEnabled`はエディタで編集できず、デフォルトはfalseです。受動で鳴らしたい場合は、作った後にVerseからtrueにしてあげます。

### 6. 触覚（`touch_emitter_component` / `touch_detector_component`）

detectorのメッシュが、`touch_emitter_component`を持つentityかその子に触れると**Active**になります。最後の接触が離れると**Inactive**です。Instantは出ません。

`Meshes`を空にすると、自分のentityの`mesh_component`を使います。乗り物のように複数のメッシュを見たい場合は、`Meshes`に並べます。

注意点として、**v43.10 / v44.00では、プレイヤーとNPCのキャラクターは触覚で検出できません。** Scene Graphの衝突イベントを出さないためです。keyframeで動かしたentityも、衝突イベントを出しません。

コインに触れたら取る、という使い方では、コインを消すとInactiveが来ます。これを無視する分岐を書いておきましょう。

### 7. 自作の空間の感覚の規則

emitterは`OnBeginSimulation`で`RegisterEmitter[]`を呼び、返ってきたcancelableを`OnEndSimulation`でcancelします。detectorは最初の購読者が付いたときに`RegisterDetector[]`を呼び、最後の購読者が去ったらcancelします。

登録が失敗するのは、すでに同じ役で登録済みの場合、実装者がcomponentでない場合、エディタのビューポートのようにゲームが動いていない場合です。成功したときだけ保持して、失敗したら後で再試行できるようにしておきます。

detectorは`EmitterType`を宣言します。その型か派生型のemitterを、すべて感じます。

ここで気を付けたいのが、**`OnSpatialChange`はトランザクションの中で走るので、`SendDown`を呼べない**ことです。ここでは記録だけして、detectorの`OnSimulate`のループで配ります。

登録は、必ず`OnEndSimulation`でcancelしてください。しないと、返すべきInactiveを出す相手がいなくなります。

### 8. v44.00のhandle化（破壊的）

v44.00で、イベントが持つentityとcomponentの参照がhandle型になりました。`DetectedEntity`は`entity_handle`なので、`Event.DetectedEntity.GetEntity[]`でentityを取ります。

イベントの`Emitter`は`component_handle`、`Detector`は`sight_detector_handle`などのhandleです。componentは`Event.Emitter.GetComponent[]`で取ります。

検出中のデータは、イベントの`Detector`ハンドルに聞きます。`Event.Detector.GetCurrentSightData[Event.Emitter]`のような形で、検出が終わっていれば失敗します。後で聞きたい場合は、両方のhandleを持っておいてください。

emitterの`GetRepresentedEntity`は`entity_handle`を返します。上書きするときは、`MakeEntityHandle(Target)`で包んであげます。

## やりがちな失敗

メッシュの無いemitterとdetectorは互いを検出しないので、そこを思い込まないようにしましょう。触覚でプレイヤーやNPCの接触を取るのも、v44.00では効きません。`OnSpatialChange`の中で`SendDown`するのも避けてください。

もう一つ、v43.xの書き方のままv44.00に上げるのも危険です。`DetectedEntity`をそのままentityとして使う書き方や、detectorのcomponentに現在のデータを聞く書き方が当てはまります。

## 確認したこと
- このページの内容は、公式ドキュメント（perception-with-scene-graphと、v43.10・v44.00のリリースノート）が元です。実機では確かめていません。
- コードは型チェック済みです（v44.10）。

## 関連
- [CustomNpcPerception](CustomNpcPerception.md)
- [SceneEventRouting](SceneEventRouting.md)
