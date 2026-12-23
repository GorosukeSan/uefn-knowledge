# 実行時の entity 生成・プレハブ・追従・後片付け

> 要約: コードで出したentityが残ったままになる、動かしたらずれる、直後の判定が当たらない。実行時にentityを作るときの手順と、つまずきやすい所をまとめて紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」）

## 最初に知っておくこと

実行時にentityを作る場合、流れは`entity{}` → `AddComponents` → `AddEntities`です。このページでは、プレハブの受け取り方、プレイヤー別の表示、他のentityへの追従、後片付けも扱います。

気を付けたいことが3つあります。作ったentityを保持しておかないと、セッション終了や機能の停止で残骸が残ります。

プレイヤー別表示の`SetPresentableToPlayers`は、v42の時点では、実行時に追加したentityにしか効かないとされていました。v43以降で変わった可能性があります。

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

まとめ役（Holder）のentityを1つ作って、その下にぶら下げると一括で消せます。digestの`GetParent`のコメントによると、親がシーンから外れれば、子のentityとcomponentもまとめて外れます。

`RemoveFromParent()`は削除ではなく、「シーンから外す」操作です。外したentityは`AddEntities`で入れ直せて、そのときはライフサイクルのフックがもう一度呼ばれます。

シミュレーション中の親に足した子は、親の状態に揃うまでライフサイクルが進みます。

componentは、**作ったときのentityにだけ**`AddComponents`してください。別のentityへの付け替えやentity間の移動は、v44.00ではログに`LogEntity: Error`が出るだけです。ただ、将来のバージョンで禁止されると告知されているので、付け先ごとに新しく作ります（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)の6）。

参考までに、v43.00では`RemoveFromEntity()`で外したcomponentを別のentityに付けられて、ログも出ませんでした。v43のリリースノートでは、別のentityに付いているcomponentへの`AddComponents`に、警告が出るようになりました。

transform_componentが無いentityに`SetGlobalTransform`や`SetLocalTransform`をすると、自動で付けてから設定してくれます。

ただし、構築時にGlobalTransform（`transform_component.GlobalTransform`）を入れても、LocalTransformから計算した値で上書きされます。構築時に位置を入れたい場合は、LocalTransform側に入れてください。

また、クライアントの`<predicts>`からはtransform_componentを足せません（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の9）。

プレイヤーキャラクターのentityに`SetGlobalTransform`すると、v44.00ではカメラの向きも一緒に回ります。向きを変えたくない場合は、Translationだけ変えたtransformを渡してあげましょう。

### 2. プレハブは`?concrete_subtype(entity)`の @editableで受ける

```verse
# 断片
@editable
EffectPrefab:?concrete_subtype(entity) = false

Spawn():void =
    if (PrefabType := EffectPrefab?):
        Instance := PrefabType{}
        ...
```

optionにしておくと、未設定でもエディター上で破綻しません。

プレハブ（entityの派生クラス）には直接コードを書かず、ロジックとデータはcomponentに置きます。こうすると、プレハブの構造を組み替えても、クラスのリファクタリングが要りません。公式でも強く推奨されている書き方です。

武器やheld_itemのテンプレート、Items / Weaponsの個別クラスのような組み込みentityクラスは、v43で`<final>`が外れました。Verseで継承した派生を`AddEntities`で出せます。

`held_item_template`の派生には`item_component`などのcomponentが自動で付きます。一方で、Weaponsの個別クラスの派生には、武器のcomponentが付いていませんでした（詳しくは[01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)の6）。

entityやprefabの名前は、Verseの識別子の規則に従う必要があります。空白を含む`Door 01`や、数字で始まる`1stDoor`は使えません。MCPやスクリプトで名前を付けるときも、英字で始めて、英数字と`_`だけにしてください。

この規則はv44.00で新しく作るものから適用され、既存のものは後で移行が求められます。v43.12までは、こうした規則はありませんでした。

ほかに、entity prefabの具象かどうかの判定が決定的でなかった不具合も、v44.00で修正が告知されています。症状の詳細は書かれていません。

v43のリリースノートには「テンプレートから作ったプレハブを親クラスにキャストできる」とありますが、実機では確かめていません。プレハブを受ける型を`held_item_template`などの親にする場合は、キャストを確かめてから使ってください。

### 3. プレイヤー別表示（SetPresentableToPlayers）: 未検証（v43以降で変わった可能性）

v42までは、配置済みのentityには効かず、`AddEntities`で実行時に追加したentityにだけ効く、という記録でした。v43で「複数エンティティでの不整合」が修正されたので、配置済みにも効くかは確かめ直しが必要です。

関数は**entityの拡張関数**の`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`で、componentには呼べません。引数の**`false`は全員に見せる、`option{array{}}`は誰にも見せない**という意味です。

今の値は`GetPresentableToPlayers()<transacts>`で読めます。Set側には効果指定子が無いので、`<transacts>`の関数や`if`の失敗コンテキストの中では呼べません。`MinUploadedAtFNVersion := 3800`が付いています。

たとえば「中にいる人にはVolumeを見せない」場合は、本物のVolumeをQueryableは残したまま`Visible=false`にします。そして見た目専用のentity（Collidable/Queryable=false）を実行時に作って、出し分けます。

途中参加者を正しく扱うため、`false`（全員）は使わず、**常にプレイヤー一覧を渡します**。参加や退出、入退場のたびに計算し直してください。

呼ぶ順序は要確認です。親に加える**前**に`SetPresentableToPlayers(option{array{Player}})`を呼ばないと、1フレームだけ全員に見える、とする実装があります。

一方で、`AddEntities`の後に呼んでいる実装もあります。その中の1つは、「見せる相手を先に決めてから再生する」という理由で、VFXの再生前に呼んでいます。

digestからは決着が付きません（子のentityに引き継がれるかも書かれていません）。どちらでも壊れないように、前に呼ぶ方をデフォルトにしています。3D UMGで使う[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)も同じ扱いです。

実機で確かめるときは、子に効くか、配置済みに効くか、AddEntitiesの前後で違うか、の3つを見てください。

インタラクトの可否をプレイヤー単位で変えたい場合も、この方法を使います。非表示ですり抜ける箱メッシュにインタラクトの派生を付けた判定entityを、ラウンド開始時に作って出し分けます。

もう一つ、特定のプレイヤーだけに見せたentityが、後から参加した人にも見える不具合は、v44.00で修正が告知されています。実機では未確認なので、参加や退出のたびの再計算を外すかは、確かめてから決めましょう。

### 4. 親子にせず位置だけ追従させる（SetOrigin）

```verse
# 断片
Follower := entity{}
Root.AddEntities(array{Follower})       # SimulationEntity 配下に追加
Follower.SetOrigin(Target)              # Target はキャラクター entity や動く物（entity をそのまま origin にできる）
Follower.SetLocalTransform(LocalOffset)
```

SimulationEntityの下に追加したまま、位置だけをTargetに追従させています。掴んだ点、ロープのビーム、プレイヤーの装飾品などに使えます。外すときは`RemoveFromParent()`です。

v44.00で`entity`が`origin`を実装したので、上のようにentityを直接渡せます。`GetTransform<override>`がentityのglobal transformを返す形で、`@available{MinUploadedAtFNVersion := 4400}`が付いています。v44.00以降にアップロードするプロジェクトが対象で、実行時の挙動はまだ確かめていません。

v43.12までは、`entity_origin{Entity := Target}`でしかentityに追従できませんでした。この書き方はv44.00でも使えますが、新しいコードはentityを直接渡す形にします。

`ResetOrigin()`を呼ぶと、親基準に戻ります。AがBを、BがAを基準にするような循環は、SetOriginが失敗します。

クライアントの`<predicts>`からは、entity以外のoriginに従うtransformの読み書きが拒否されます。entityをoriginにしておけば、この制限にはかかりません。

vehicleに付けたentity（`entity_origin`経由を含む）が消えたりカクついたりする不具合は、v44.00で直りました。

同じフレームのクエリへの反映も気になるところです。**すでに置かれているentityを動かした直後**は、同じフレームのOverlapやSweepに新しい位置が反映されるとされています。実機ではまだ確かめていません。

反映されるなら、移動とクエリの間の`Sleep(0.0)`は要らなくなります。v42までは、追従の各段の間に`Sleep(0.0)`を挟む実装がありました。

**同じフレームに追加したentity**の場合は、反映されるかを確かめていません。追加してすぐ動かす、親を動かす、追加してすぐ外す、といった場合です。「追加 → 動かす → すぐ判定」の間には、`Sleep(0.0)`を残しておくと安全です。

生成直後やテレポート直後に物理（SetDynamic）を有効にする場合も、1フレーム待ってからにしておくと安心です。

### 5. 生成直後の当たりに頼らず、置いた位置で判定する

スポーンした瞬間の当たりには頼らないようにします。必ず「置いた位置」で判定する作りにしておきましょう。

### 6. 予約・借用は生成物側のOnEndSimulationで返す

手続き的な配置で、グリッドの予約のように範囲を借りる場合の話です。作ったentityに「生成物」のcomponentを付けて、その`OnEndSimulation`で借りた分を返します。範囲外、破壊、停止のどれで消えても、返し忘れが起きません。

### 7. スケールではなくcmの @editableで大きさを持つ

原点中心の100cm立方体のような基本形状メッシュを、判定に使う場合です。配置のスケールに頼らず、`Radius`と`Height`（cm）を@editableにして、生成時に適用します。底面は原点に揃えてください。

### 8. 付けられた直後に根を動かすと、子が親相対でずれたまま残る（確認済み（v43.00））

ロードアウトのプレハブで付けた独自キャラクターで起きた現象です。根（体）の直下にある見た目、粒、ライト、カメラの位置が、上に約2 mずれたまま残りました。

前後左右のずれは0で、値は毎回少し違います。体は床にあるのに、見た目がずっと浮いて見えました。開始の1フレーム後に根を持ち主の位置へ動かす処理を切っても、ずれは同じでした。

回避するには、根のcomponentの`OnBeginSimulation`で、直下の子の`GetLocalTransform().Translation`を覚えます。開始から2秒ほどは毎フレーム確認して、1 cm以上ずれていたら位置だけ`SetLocalTransform`で戻します。

向きと大きさはそのままで大丈夫です。一度戻した後は、移動しても子がずれることはありませんでした。

見つけるには、子の`GetLocalTransform()`を1秒ごとにPrintします。見た目の高さと体の高さを比べるだけでは、どちらがずれているか分かりません。

### 9. 追加した直後のentityは原点にいる: 位置に依存する探索は「見つかるまで再試行」する（片側だけ確認）

入口のcomponentが、`OnSimulate`の最初に1回だけ近くの相手を探していた例です。相手のprefabは、`AddEntities`した「後」に`SetGlobalTransform`で配置されていました。そのため、探した時点では原点にいて見つかりません。

短い間隔で、上限つきで探し直すようにして解決しました。確認したのは、修正後に失敗のログが消えたことだけです。

生成直後の位置、親子、componentを前提にする探索は、生成と配置の順序に頼らないようにしてください。

### 10. 「覚えた位置」を毎フレーム書き戻さない（片側だけ確認）

設置物の位置がおかしかった例です。原因は、componentが`OnBeginSimulation`でentityの位置、向き、スケールを覚えて、拡大縮小のたびに全部書き戻していたことでした。

prefabのルート自体にメッシュがあったので、足元に置いた後も、置く前の位置へ毎フレーム戻されていたわけです。

覚えるのはスケールだけにします。書くときは`GetGlobalTransform`で今の位置と向きを読み直して、スケールだけ差し替えます。

同じ書き方の別のcomponentも直しました。確認できたのは、MCPでのprefab構造と、修正後のビルドが通ることまでで、実機は未確認です。

### 11. 追従は`SetParent`の付け替えより`SetOrigin`（片側だけ確認）

子の付け替えでは、付け替えの瞬間に位置と状態がずれました。毎フレーム追従させる方法は、1フレーム遅れます。

そこで、常にワールド直下に置いて、originをキャラクターにして相対位置で入れます（4の形）。足元への追従は、セッションとスクリーンショットで確認しました。他のプレイヤー視点は未確認です。

`SetOrigin`を外すと原点側へ飛ぶ問題もありました。外す前にワールド位置を取っておき、originを解除した後に同じ位置へ置き直すと回避できます。

### 12. 実行時に作る見えない箱で標準のインタラクト表示を出す（未検証: 届く距離は未測定）

スマホのインタラクトのタッチボタンは、「インタラクトできる物を見ているとき」にしか出ません。範囲内でどこを向いてもEで始める独自の入力は、スマホでは始められませんでした。

標準の表示を出すには、インタラクタブルcomponentの派生を付けた見えない箱メッシュを、実行時に作ります。見せる相手は`SetPresentableToPlayers`で絞ります（レベル配置のentityには効きません）。

箱が大きいとカメラが箱の中に入ってしまい、表示が出ません。そのため、一回りずつ大きい箱を重ねます。届く距離は公開資料に無く、まだ測れていません。

### 13. 当たり判定付きの足場は世界直下、携行中は子にして判定オフ（未検証）

アニメ中に足場を作るとき、判定がいつも付いて回ると衝突し続けてしまいます。そこで次の方針にしますが、実機では確かめていません。

展開中はSimulationEntityの直下に置いて、判定を有効にします。展開後はキャラの子にして、判定をオフにします。降りたら世界へ戻して足場として残し、範囲の外で消します。消す前に世界へ移してから、格納アニメを流します。

### 14. 親を動かすと、離れた場所にいる子も一緒に動く（片側だけ確認）

板の上のentityをまとめて動かそうとして、親（仕組み一式）を動かした例です。板の外にあった子のentityも一緒に動き、入口の判定が消えたように見えました。

親が別の場所の子を持つ構成では、親の移動が子にも伝わります。影響する範囲を数えてから動かしてください。このときは、MCPで元の位置へ戻して復旧できました。

## やりがちな失敗

作ったものを保持せず放置すると、残骸が残ります。途中参加を考えずに、`SetPresentableToPlayers(false)`で全員表示に戻すのも避けてください。

配置済みの判定メッシュを残したまま実行時の判定を足すと、視線を遮ってしまいます。実行時に作ったentityで、AddEntitiesする前に`GetSimulationEntity[]`を使うと、必ず失敗します。

## 確認したこと
- コードは型チェック済みです（v44.10）。
- 確認済み（v43.00）: 組み込みentityクラスをVerseで継承した派生を`AddEntities`で出せること。8の、子が親相対でずれて残る現象。
- 片側だけ確認（v43.00）: 外したcomponentを別のentityに付けても、ログが出なかったこと。
- 片側だけ確認: 9、10、11、14の内容。
- digestが元: 親子の寿命、`RemoveFromParent`と`AddEntities`の動き、componentを作ったentityにだけ足すこと、transformの扱い、`SetPresentableToPlayers`の引数の意味、originと`<predicts>`の制限。
- 公式ドキュメントやリリースノートが元（実機では未確認）: カメラの向きが回る件、prefabの判定の修正、後から参加した人に見える不具合の修正、vehicleの不具合の修正。
- 未検証: プレイヤー別表示の実機での動き、親クラスへのキャスト、entityを直接originに渡した場合の実行時の挙動、同じフレームのクエリ反映。12と13も確かめていません。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
