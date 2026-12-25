# 実行時の entity 生成・プレハブ・追従・後片付け

> 要約: コードで出したentityが残ったままになる、動かしたらずれる、直後の判定が当たらない。実行時にentityを作るときの手順と、つまずきやすい所をまとめて紹介します。
> 対象: UEFN v44.00

## 最初に知っておくこと

実行時にentityを作る場合、流れは`entity{}` → `AddComponents` → `AddEntities`です。このページでは、プレハブの受け取り方、プレイヤー別の表示、他のentityへの追従、後片付けも扱います。

気を付けたいことが3つあります。作ったentityを保持しておかないと、機能を止めたりセッションが終わったりしたときに、消せずに残ってしまいます。

プレイヤー別表示の`SetPresentableToPlayers`は、引数の`false`が「全員に見せる」という意味です。「だれにも見せない」ではありません。

また、インタラクト系のcomponentのEnableやDisableは全員に効くので、プレイヤー単位では無効にできません。

## 作り方と注意点

### 1. 組み立て手順

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

marker_component<public> := class<final_super>(component){}

builder_component<public> := class<final_super>(component):
    var Built:[]entity = array{}

    OnSimulate<override>()<suspends>:void =
        defer:
            for (E : Built):
                E.RemoveFromParent()
            set Built = array{}
        # 呼ぶ側: 自分の位置に 1 つ作り、戻り値の entity をそのまま使う
        Spawned := Build(Entity.GetGlobalTransform())
        if (Spawned.IsInScene[]):
            Print("built")
        Sleep(Inf)

    Build(TargetTransform:transform):entity =
        Child := entity{}
        Marker := marker_component{Entity := Child}   # component は所属 entity を指定して作る
        Child.AddComponents(array{Marker})
        Entity.AddEntities(array{Child})
        Child.SetGlobalTransform(TargetTransform)
        set Built += array{Child}
        Child
```
（型チェック済み・v44.10）

Buildで子のentityとcomponentを作り、`AddEntities`で足してから位置を合わせています。作ったものはBuiltに覚えておき、deferでまとめて`RemoveFromParent()`します。`OnEndSimulation`で片付ける形でも大丈夫です。

まとめるための親entity（Holder）を1つ作って、その下にぶら下げると一括で消せます。digestの`GetParent`のコメントによると、親がシーンから外れれば、子のentityとcomponentもまとめて外れます。

`RemoveFromParent()`は削除ではなく、「シーンから外す」操作です。外したentityは`AddEntities`で入れ直せて、そのときはライフサイクルのフックがもう一度呼ばれます。

シミュレーション中の親に足した子は、親の状態に揃うまでライフサイクルが進みます。

componentは、**作ったときのentityにだけ**`AddComponents`してください。別のentityへの付け替えやentity間の移動は、v44.00ではログに`LogEntity: Error`が出るだけです。ただ、将来のバージョンで禁止されると告知されているので、付け先ごとに新しく作ります（[同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)の6）。

参考までに、v43.00では`RemoveFromEntity()`で外したcomponentを別のentityに付けられて、ログも出ませんでした。v43のリリースノートでは、別のentityに付いているcomponentへの`AddComponents`に、警告が出るようになりました。

transform_componentが無いentityに`SetGlobalTransform`や`SetLocalTransform`をすると、自動で付けてから設定してくれます。

ただし、構築時にGlobalTransform（`transform_component.GlobalTransform`）を入れても、LocalTransformから計算した値で上書きされます。構築時に位置を入れたい場合は、LocalTransform側に入れてください。

また、クライアントの`<predicts>`からはtransform_componentを足せません（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の9）。

v44.00のリリースノートによると、プレイヤーキャラクターのentityに`SetGlobalTransform`すると、カメラの向きも一緒に回ります。向きを変えたくない場合は、Translationだけ変えたtransformを渡してあげましょう。行き先は床の高さに合わせてください。浮いた場所へ移すと、`TeleportTo`でも`SetGlobalTransform`でも引き戻されることがあります（[プレイヤーのテレポート・向き変更・スタシス](../04_Gameplay_Platform/TeleportAndStasis.md)の1）。

### 2. プレハブは`?concrete_subtype(entity)`の @editableで受ける

```verse
@editable
EffectPrefab:?concrete_subtype(entity) = false

Spawn():void =
    if (PrefabType := EffectPrefab?):
        Instance := PrefabType{}
        ...
```

optionにしておくと、未設定のままでもエディタで問題なく扱えます。

プレハブ（entityの派生クラス）には直接コードを書かず、ロジックとデータはcomponentに置きます。こうすると、プレハブの構造を組み替えても、クラスのリファクタリングが要りません。公式でも強く推奨されている書き方です。

武器やheld_itemのテンプレート、Items / Weaponsの個別クラスのような組み込みentityクラスは、v43で`<final>`が外れました。Verseで継承した派生を`AddEntities`で出せます（v43.00）。

`held_item_template`の派生には`item_component`などのcomponentが自動で付きます。一方で、Weaponsの個別クラスの派生には、武器のcomponentが付きません（詳しくは[01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)の6）。

entityやprefabの名前は、Verseの識別子の規則に従う必要があります。空白を含む`Door 01`や、数字で始まる`1stDoor`は使えません。MCPやスクリプトで名前を付けるときも、英字で始めて、英数字と`_`だけにしてください。

この規則はv44.00で新しく作るものから適用され、既存のものは後で移行が求められます。v43.12までは、こうした規則はありませんでした。

ほかに、entity prefabがconcreteかどうかの判定結果が、毎回同じにならない不具合も、v44.00で修正が告知されています。症状の詳細は書かれていません。

v43のリリースノートには「テンプレートから作ったプレハブを親クラスにキャストできる」とあります。キャストは失敗することもある式なので、`if`の中で確かめてから使います。

### 3. プレイヤー別表示（SetPresentableToPlayers）

関数は**entityの拡張関数**の`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`で、componentには呼べません。引数の**`false`は全員に見せる、`option{array{}}`は誰にも見せない**という意味です。

今の値は`GetPresentableToPlayers()<transacts>`で読めます。Set側にはエフェクト指定子が無いので、`<transacts>`の関数や`if`の失敗コンテキストの中では呼べません。`MinUploadedAtFNVersion := 3800`が付いています。

たとえば「中にいる人にはVolumeを見せない」場合は、本物のVolumeをQueryableは残したまま`Visible=false`にします。そして見た目専用のentity（Collidable/Queryable=false）を実行時に作って、出し分けます。

途中参加者を正しく扱うため、`false`（全員）は使わず、**常にプレイヤー一覧を渡します**。参加や退出、入退場のたびに計算し直してください。

呼ぶのは、`AddEntities`で親に加える**前**にします。見せる相手を決めてから、シーンに入れるためです。

親に設定した相手は、子には引き継がれません。v44.00で親に`option{array{}}`を設定しても、子の`GetPresentableToPlayers()`は`false`のままです。3D UMGで使う[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)も、親に加える前に呼ぶ順番です。

インタラクトの可否をプレイヤー単位で変えたい場合も、この方法を使います。非表示ですり抜ける箱メッシュにインタラクトの派生を付けた判定entityを、ラウンド開始時に作って出し分けます。

もう一つ、特定のプレイヤーだけに見せたentityが、後から参加した人にも見える不具合は、v44.00のリリースノートで修正が告知されています。

### 4. 親子にせず位置だけ追従させる（SetOrigin）

```verse
Follower := entity{}
Root.AddEntities(array{Follower})       # SimulationEntity 配下に追加
Follower.SetOrigin(Target)              # Target はキャラクター entity や動く物（entity をそのまま origin にできる）
Follower.SetLocalTransform(LocalOffset)
```

SimulationEntityの下に追加したまま、位置だけをTargetに追従させています。掴んだ点、ロープのビーム、プレイヤーの装飾品などに使えます。外すときは`RemoveFromParent()`です。

v44.00で`entity`が`origin`を実装したので、上のようにentityを直接渡せます。`GetTransform<override>`がentityのglobal transformを返す形で、`@available{MinUploadedAtFNVersion := 4400}`が付いています。v44.00以降にアップロードするプロジェクトが対象です。

v43.12までは、`entity_origin{Entity := Target}`でしかentityに追従できませんでした。この書き方はv44.00でも使えますが、新しいコードはentityを直接渡す形にします。

`ResetOrigin()`を呼ぶと、親を基準にした位置に戻ります。AがBを、BがAを基準にするような循環になる場合は、SetOriginが失敗します。

クライアントの`<predicts>`からは、entity以外のoriginに従うtransformの読み書きが拒否されます。entityをoriginにしておけば、この制限にはかかりません。

vehicleに付けたentity（`entity_origin`経由を含む）が消えたりカクついたりする不具合は、v44.00のリリースノートで修正が告知されています。

同じフレームのクエリへの反映も気になるところです。v43のリリースノートでは、**すでに置かれているentityを動かした直後**は、同じフレームのOverlapやSweepに新しい位置が反映されるとされています。

**同じフレームに追加したentity**については、このリリースノートに書かれていません。「追加 → 動かす → すぐ判定」と続ける場合は、判定の前に`Sleep(0.0)`を入れておきます。

生成直後やテレポート直後に物理（SetDynamic）を有効にする場合も、1フレーム待ってからにしておくと安心です。

### 5. 生成直後の当たりに頼らず、置いた位置で判定する

スポーンした瞬間の当たりには頼らないようにします。必ず「置いた位置」で判定する作りにしておきましょう。

### 6. 予約した範囲は、作ったentity側のOnEndSimulationで解放する

プロシージャルな配置で、グリッドのように範囲を予約して使う場合の話です。作ったentityに管理用のcomponentを付けて、その`OnEndSimulation`で予約を解放します。範囲外、破壊、停止のどれで消えても、解放し忘れが起きません。

### 7. 大きさはスケールではなくcm単位の @editableで指定する

原点中心の100cm立方体のような基本形状メッシュを、判定に使う場合です。配置のスケールに頼らず、`Radius`と`Height`（cm）を@editableにして、生成時に適用します。底面は原点に揃えてください。

### 8. 追加された直後にルートを動かすと、子の相対位置がずれたまま残る

ロードアウトのプレハブで独自のキャラクターを付けると、ルート（体）の直下にある子の位置が、ずれたまま残ることがあります。v43.00のセッションでは、見た目やカメラが上に約2 mずれました。

前後左右のずれは0で、値は毎回少し違います。体は床にあるのに、見た目がずっと浮いて見えます。開始の1フレーム後にルートを持ち主の位置へ動かす処理を切っても、ずれは同じでした。

回避するには、ルートのcomponentの`OnBeginSimulation`で、直下の子の`GetLocalTransform().Translation`を覚えます。開始から2秒ほどは毎フレーム確認して、1 cm以上ずれていたら位置だけ`SetLocalTransform`で戻します。

向きと大きさはそのままで大丈夫です。一度戻した後は、移動しても子はずれません。

見つけるには、子の`GetLocalTransform()`を1秒ごとにPrintします。見た目の高さと体の高さを比べるだけでは、どちらがずれているか分かりません。

### 9. 追加した直後のentityは原点にいる: 位置に依存する探索は「見つかるまで再試行」する

`OnSimulate`の最初に1回だけ近くの相手を探すと、見つからないことがあります。相手のprefabが、`AddEntities`した「後」に`SetGlobalTransform`で配置される場合です。探した時点では、相手はまだ原点にいます。

短い間隔で、上限つきで探し直すようにすれば見つかります。

生成直後の位置、親子、componentを前提にする探索は、生成と配置の順序に頼らないようにしてください。

### 10. 「覚えた位置」を毎フレーム書き戻さない

`OnBeginSimulation`でentityの位置、向き、スケールを覚えて、拡大縮小のたびに全部書き戻すと、置いた物の位置がおかしくなります。

`AddEntities`の後に`SetGlobalTransform`で置いても、置く前に覚えた位置へ毎フレーム戻されるためです。

覚えるのはスケールだけにします。書くときは`GetGlobalTransform`で今の位置と向きを読み直して、スケールだけ差し替えます。

### 11. 追従は`SetParent`の付け替えより`SetOrigin`

子の付け替えでは、付け替えの瞬間に位置と状態がずれます。毎フレーム追従させる方法は、1フレーム遅れます。

そこで、常にワールド直下に置いて、originをキャラクターにして、相対位置を設定します（4の形）。

`SetOrigin`を外したときに、原点側へ飛んだことがあります。v44.10で`ResetOrigin()`したときは、親が原点以外にあり、向きや大きさが付いていても、ワールドの位置・向き・大きさは変わりませんでした。ずれて困る物は、外す前にワールド位置を取っておき、originを解除した後に同じ位置へ置き直しておくと確実です（[SetOrigin](../../verse-api/Verse/entity/SetOrigin.md)）。

### 12. 実行時に作る見えない箱で標準のインタラクト表示を出す

スマホのインタラクトのタッチボタンは、「インタラクトできる物を見ているとき」にしか出ません。範囲内でどこを向いてもEで始められる独自の入力だと、スマホにはボタンが出ません。

標準の表示を出すには、インタラクタブルcomponentの派生を付けた見えない箱メッシュを、実行時に作ります。見せる相手は`SetPresentableToPlayers`で絞ります。

箱が大きいとカメラが箱の中に入ってしまい、表示が出ません。そのため、一回りずつ大きい箱を重ねます。届く距離は、公開資料に書かれていません。

### 13. 親を動かすと、離れた場所にいる子も一緒に動く

一か所にあるentityをまとめて動かそうとして親を動かすと、離れた場所にいる子のentityも一緒に動きます。離れた子が判定を担当していると、判定が消えたように見えます。

親が別の場所の子を持つ構成では、親の移動が子にも伝わります。影響する範囲を数えてから動かしてください。

## やりがちな失敗

作ったものを保持せず放置すると、シーンに残り続けます。途中参加を考えずに、`SetPresentableToPlayers(false)`で全員表示に戻すのも避けてください。

配置済みの判定メッシュを残したまま実行時の判定を足すと、視線を遮ってしまいます。実行時に作ったentityで、AddEntitiesする前に`GetSimulationEntity[]`を使うと、必ず失敗します。

## 関連
- [同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)
- [componentのライフサイクル](ComponentLifecycle.md)
- [Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)
- [範囲検知（Volume / ゾーン）の設計](VolumeZoneDesign.md)
- [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
