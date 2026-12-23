# タグと interface キャストによる疎結合な発見

> 要約: 操作したい相手の参照が持てない、対象を足すたびにコードを直している、という人向けに、Verseタグとinterfaceで相手を探して動かす方法を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目 4 のタグ関数は v43.00 で確認済み。項目 6 は未検証。他は digest の宣言）

## 参照を持てない相手をどう動かすか

NPCの振る舞い（npc_behavior）などは、エディター参照を持てません。また、「全機能を強制終了」や「種類を問わず一括ON/OFF」を個別の参照で書くと、対象を足すたびに直すことになります。

そこで、相手はVerseタグで探して、interfaceへのキャストで「その能力を持つものだけ」を操作します。こうすると、対象を増やすときはタグかcomponentを付けるだけで済みます。

## やり方

### 1. 実行時のタグ付け・外し

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

target_tag<public> := class(tag){}

# 付けた entity を target_tag の目印にするマーカー component
target_marker_component<public> := class<final_super>(component):
    var TagKey:?tag_key = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set TagKey = option{Entity.AddTag(target_tag{})}

    OnEndSimulation<override>():void =
        if (Key := TagKey?, Entity.RemoveTag[Key]) {}
        (super:)OnEndSimulation()
```

付けたentityを「狙われる目印」にするだけの、マーカー用のcomponentです。実行時にAddComponentsしても、ちゃんと動きます。

相手側は`GetSimulationEntity[].FindDescendantEntitiesWithTag(tag)`で探して、公開関数を呼びます。受け側が実行中でない場合は、`<decides>`の失敗で無視します。

AddTagはtag_keyを返すので、外すときは`RemoveTag[Key]`に渡してあげます。検索結果の順番には依存しないでください。

### 2. タグ ＋ interfaceキャストで一斉操作

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

exit_tag<public> := class(tag){}

exitable<public> := interface:
    Exit<public>():void

# この entity の子孫のうち exit_tag が付いたものから、exitable な component だけを探して Exit を呼ぶ
exit_all_component<public> := class<final_super>(component):
    ExitAll():void =
        for:
            Tagged : Entity.FindDescendantEntitiesWithTag(exit_tag)
            AnyComponent : Tagged.GetComponents()
            Target := exitable[AnyComponent]
        do:
            Target.Exit()

    # 呼ぶ側の例: 何かの合図のあとに 1 回だけ一斉に終了させる
    OnSimulate<override>()<suspends>:void =
        Sleep(5.0)
        ExitAll()
```

exit_tagが付いた子孫の中から、exitableなcomponentだけを探してExitを呼びます。対象に加えたいときは、interfaceを実装してタグを付けるだけです。

ここで間違えやすいのが引数です。AddTagはタグのインスタンス（`target_tag{}`）を取りますが、FindDescendantEntitiesWithTagはタグの型そのもの（exit_tag）を取ります。インスタンスを渡すと型エラーになります（v44.00のdigestの宣言）。

### 3. 標準interface（enableable）で種類を問わずON/OFF

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

enable_all_component<public> := class<final_super>(component):
    SetAll(On:logic):void =
        for (C : Entity.GetComponents(), T := enableable[C]):
            if (On?) then T.Enable() else T.Disable()

    # 呼ぶ側の例: 動いている間は無効にし、終了時に必ず戻す
    OnSimulate<override>()<suspends>:void =
        defer:
            SetAll(true)
        SetAll(false)
        Sleep(5.0)
```

forの条件で失敗したものは飛ばされるので、mesh / light / interactableを同じコードで扱えます。OnSimulateの頭に`defer: SetAll(true)`を置いているので、除去や終了のときには元に戻ります。

v42までは、`Enable()`するとAutoPlayがオフのサウンドやパーティクルまで再生される不具合がありました。v43.00のリリースノート（破壊的変更）で、修正されたと書かれています。前の挙動を前提にしたコードが無いか、確認してみてください。

### 4. デバイスもタグで探す

デバイスは、`FindCreativeObjectsWithTag(tag)`で探してデバイス型へキャストし、距離が一番近いものを選ぶ、といった使い方をします（[EditableDesign](EditableDesign.md)の3）。

v43では、creative_device / creative_objectにもタグ関数が入りました。AddTag / ContainsTag / ContainsAnyTag / ContainsAllTags / RemoveTag / RemoveAllTags / RemoveAllTagsExceptです。

Verseから付けたタグもFindCreativeObjectsWithTagで見つかり、RemoveTagすると見つからなくなります。デバイスや小道具の役割を実行中に付け替えて、同じ検索で拾えるわけです。エディタで付けたタグと扱いが違うかは、まだ確認していません。

タグのクラスに親子を作ると、親のタグで全体を、子のタグで一部を探せます。例えば、ステージ全体のリセットは親で、区画ごとの操作は子で、という形です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

stage_object<public> := class(tag){}
stage_door<public> := class(stage_object){}

stage_query_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        var All:int = 0
        for (E : Entity.FindDescendantEntitiesWithTag(stage_object)):
            set All += 1
        var Doors:int = 0
        for (E : Entity.FindDescendantEntitiesWithTag(stage_door)):
            set Doors += 1
        Print("stage={All} door={Doors}")
```

ただし、派生のタグが基底の型の検索で見つかるかは、型チェックまでしか確かめていません。

### 5. tag_viewは使わない

v43でtag_viewは非推奨になりました。v42まではtag_view / GetTagsが使えましたが、移行先はhas_tagsです。

### 6. 受け手のcomponentが自分でタグを付ける

エディタでタグを付け忘れると、入力などのイベントが届きません。受け手のcomponentがOnBeginSimulationの頭で`Entity.AddTag(...)`してあげると安心です（v43でentityがhas_tagsを実装しています）。

送る側は、OnBeginSimulationの順番に依存しないようにします。最初のイベントが来たときに、タグ付きのentityを集めてキャッシュする形です。エディタのタグと自己登録が重なっても1回だけ送り、OnEndSimulationでキャッシュを捨てます。起動ログで、送り先の数と受け手の数が合っているかを確かめてください。

v44.00時点（確認はv43.12）では、MCPからentityにタグ（tag_component）を書けません。componentが自分にAddTagする形なら、配置の設定も要らなくなります（[EditableDesign](EditableDesign.md)の11）。このやり方は、実機のプレイではまだ確認していません。

## やってしまいがちなこと

付けたタグは、OnEndSimulationで外してください。また、一斉操作の対象をコードに列挙すると、対象を足すたびに直すことになります。

## 確認したこと
- digestの宣言: 4と6以外の内容は、主にこれをもとにしています。
- 確認済み（v43.00）: 4のタグ関数（Verseから付けたタグが検索で見つかり、外すと見つからないこと）。
- 未検証: 派生のタグが基底の型の検索で見つかること（型チェックまで）。
- 未検証: 6の自己登録の方法（ビルドとログ設計まで。実機のプレイは未確認）。
- v43.00時点で未確認: エディタで付けたタグと、Verseから付けたタグの扱いの違い。

## 関連
- [EditableDesign](EditableDesign.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
