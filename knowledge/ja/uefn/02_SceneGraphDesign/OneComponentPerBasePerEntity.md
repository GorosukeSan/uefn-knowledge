# 同じ基底の component を 1 つの entity に複数付けるとき（実行時は付く・エディタでは付かない。設計は Action ごとに entity を分ける）

> 要約: 同じ基底のcomponentを1つのentityに2つ付けたいのに、エディタでは「付けられない」と言われる。実行時とエディタの違いと、entityを分ける作り方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 実行時とエディタで違う

同じ基底（`<final_super>`の系統）から派生したcomponentを2つ、1つのentityに付けたい場合の話です。ややこしいことに、実行時とエディタで結果が違います。

**実行時は2つとも付きます。** Verseの`AddComponents`で付けると、派生側に`<final_super>`があってもなくても、`GetComponents()`の数は2になりました。試したのは中身の無い自作componentだけです。meshやlightなどの標準componentでも同じかは、まだ確かめていません。

**エディタやMCPでは付きません。** 同じ基底の派生を同じentityに2つ付けようとすると、`Could not attach component`になりました。v43.12までのMCPの`EntityToolset`の説明にも、「1つの型につき1つ（サブクラスを含む）」と書かれています。レベルに置く構成は、この制限を受けます。

公式ドキュメント（mesh-component / creating-your-own-component-using-verse）でも、同じcomponentのクラスか派生クラスは1つのentityに1つだけです。たとえば`capsule_light_component`を付けたら、どちらも`light_component`の派生なので`rect_light_component`は付けられません。

別の公式ページには、`point_light_component`と`rect_light_component`を1つのentityに付けられるという例があり、食い違っています。ここでは前者を採ります。なお公式ドキュメントでは、外したcomponentを`AddComponents`で戻すときも、親のentityは変えられないとされています。こちらは実機で見ていません。

もう一つ、Verseから`AddComponents`して、追加が許されないcomponentだった場合は、**エラーにならずにスキップされます**。エディタやMCPのAddComponentなら、エラーが返ります。

## ほかに知っておくこと

基底のクラスは`class<final_super>(component)`にする必要があります。componentを直接継承するクラスに`<final_super>`が無いと、3680になります。

同じ系統が2つあると、`GetComponent[基底]`で引けるのは1つだけです。どちらが返るかに頼ったコードになってしまいます。そもそも基底の型で引いて派生が返るかどうかも、digestに記述が無く、まだ確かめていません。

メッシュも、1つのentityに1つで考えます。インタラクトの判定はメッシュの衝突になるので、判定用のメッシュと見た目のメッシュを同じentityに置かないでください。

Verseは多重継承ができないので、「条件」と「移動」の両方の性質を1つのクラスに持たせることもできません。

こういった理由から、「1つのentityに同じ系統は1つ」「Actionごとにentityを分ける」を基本にするのがオススメです。

## 作り方

### 1. 1 entity = 1 Action（Kitをentity単位で積む）

```
Feature (feature_component)
├─ Action_Timer   (timer_action_component)      ← action 派生は 1 つずつ
├─ Action_Spawn   (spawn_action_component)
└─ Action_Reward  (reward_action_component)
```

Featureの下に、Actionを1つずつ子のentityとして並べる形です。親は`Entity.FindDescendantComponents(action_base_component)`で集めて呼びます。音のミキサーやBGMを重ねたい場合も、子のentityを分けます。

実行時なら同じentityに2つ付けられますが、この形は崩さないでください。エディタで同じ構成を置けないのと、基底型の`GetComponent`で1つしか引けないためです。

能力の仕組みで実際の例を見てみましょう。能力の基底`ability_component<abstract><final_super>(component)`から、dash、heal、spawn_fxを派生させます。1つのアイテムentityに、2つ目をMCPのAddComponentで付けると「Could not attach component」になりました。

そこで能力は「1能力 = 1子entity」として、アイテムの子に並べます。発動する側は、ルートと直下の子から`GetComponent[ability_component]`で集めます。CreatePrefabFromEntitiesでprefab化しても、子ごと入ります。

子entityの名前がそのままCSVの列名になるので、データの単位としても安定します（[05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)の7）。

### 2. 並べて置きたい役割は別の基底にする

条件と移動のように、同じentityに一緒に置きたい役割もあります。その場合は、それぞれを`component`から直接継承した別系統の基底（`class<final_super>(component)`）にします。

互いの継承ツリーは入れ子にしません。こうすれば、エディタでも同じentityに置けます。

### 2b. 派生クラスに`<final_super>`を付けるかどうか

実行時は、派生側に`<final_super>`があってもなくても、2つとも付きました。つまり、数の制限には使えません。

`<final_super>`が要るのは、componentを直接継承する基底だけです（無いと3680）。派生には、付けても付けなくても大丈夫です。「1つのentityに1つ」を守らせたい場合は、型に頼らず、3のコメントと5の確認で守ります。

### 3. 「1 entityに1つまで」をクラス頭コメントに書く

プレイヤーに付くviewの派生、移動体の派生、ターゲットの派生、アイテムを持っているか判定する派生などは、位置や状態を取り合う系統です。基底のコメントに、「派生どうしは1 entityに1つまで」とはっきり書いておきましょう。

レベルの木を組む人の置き間違いを防ぐためです。実行時には止まらないので、このコメントが唯一の歯止めになります。

### 4. メッシュは1 entity 1つ

見た目のメッシュを親に持たせた場合、判定用のメッシュは子のentityに分けるか、外してしまいます。

### 5. 追加したら付いたかを確かめる

黙ってスキップされる可能性があるので、`AddComponents`の後に`GetComponent[T]`で確認して、失敗ならPrintします。同じ系統を2つ付けない前提なら、付ける前に`GetComponent[基底]`が失敗することも確かめておきます。

### 6. componentは作ったときのentityにだけ足す（別のentityへ移さない）

v44.00のdigestの`AddComponents`の説明には、componentは作ったときのentityにだけ足すようにとあります。別のentityに足すのはサポート外で、当てにしてはいけません。

付け替えは、将来の版で禁止されると告知されています。構築したentity以外への`AddComponents`や、entity間の移動がこれに当たります。`RemoveFromEntity()`で外してから別のentityへ足す形も、「entity間の移動」です。

44.00では、ログに`LogEntity: Error`が出るだけで、動作は止まりません。v43.00では、`RemoveFromEntity()`で外したcomponentを別のentityに`AddComponents`でき、警告やエラーのログも出ませんでした。

別のentityに同じ機能を持たせたい場合は、**付け先用に新しく作ってください**。`xxx_component{Entity := 付け先}`で作り、`Entity :=`とAddComponentsの呼び先を食い違わせないようにします。

```verse
# 断片
# 推奨: 同じ型を付け先 entity 用に新しく作る
NewMesh := my_mesh_component{Entity := Other}
Other.AddComponents(array{NewMesh})
# 使わない（44.00 ではエラーログ、将来は禁止）: Old.RemoveFromEntity(); Other.AddComponents(array{Old})
```

既存のコードに付け替えが残っていないかは、grepで探せます。実行ログの`LogEntity: Error`と、`RemoveFromEntity()`の後に別のentityへ`AddComponents`している箇所を見てください。

### 使用例: 付け先用に新しく作って確かめる

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

marker_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("marker attached")

# 子の entity それぞれに、専用の component を作って付ける
marker_installer_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        for (Target : Entity.GetEntities()):
            Install(Target)

    Install<private>(Target:entity):void =
        if (Target.GetComponent[marker_component]):
            Print("already has one")
        else:
            NewMarker := marker_component{Entity := Target}
            Target.AddComponents(array{NewMarker})
            # 黙ってスキップされるので、付いたかを見る
            if (not Target.GetComponent[marker_component]):
                Print("add failed")
```
（型チェック済み・v44.10）

付ける前に同じ基底があるかを見て、付けたあとにもう一度確かめる形です。componentは別のentityへ移さず、付け先の数だけ新しく作ります。型チェックまでで、UEFNでは動かしていません。

## やりがちな失敗

実行時に付いたからといって、同じ基底の派生を1つのentityに2つ付ける構成にしないようにしましょう。エディタで再現できず、`GetComponent[基底]`がどちらを返すかに頼ることになります。派生側の`<final_super>`で「1つだけ」を保証できると考えるのも誤りです。

条件の基底を、action基底の派生として作るのも避けます。外したcomponentを別のentityへ付け直す前提の作り方も、44.00ではエラーログが出て、将来は禁止されます。

## 確認したこと
- 片側だけ確認（v43.00）: 実行時は2つとも付くこと、派生側の`<final_super>`の有無で変わらないこと、エディタやMCPでは付かないこと。
- 片側だけ確認（v43.00）: 外したcomponentを別のentityに足しても、警告やエラーが出なかったこと。
- ビルドで確認（v43.00）: component直下のクラスに`<final_super>`が無いと3680になること。
- digestの宣言: `AddComponents`がスキップすること（コメントは「If a component is not allowed to be added to this entity it is skipped」。v44.00でも同じ）と、作ったentityにだけ足すという説明。
- 公式ドキュメント: v44.00のリリースノートの、付け替え禁止の予告。
- 未検証: 標準componentでも実行時に2つ付くかと、基底の型で引いて派生が返るかどうか。

## 関連
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)
