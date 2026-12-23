# Scene Graph 標準 component / API の制約と回避（設計に効くもの）

> 要約: 作り始めてから「継承できない」「判定が取れない」と気づいて困らないように、設計に影響するScene Graphの制約と回避方法を、レイキャスト、インタラクト、移動、当たり判定などの順にまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」）

## 先に知っておきたい理由

標準componentの制約を知らずに設計すると、後から困ります。継承を前提にしていた、標準と同じcomponentを自作していた、判定が取れなかった、といったことに後で気づきます。

気になる項目だけ拾い読みしても大丈夫です。

## 制約と回避方法

### 1. componentを新設する前に標準componentをdigestで探す

表示名と説明は`/Verse.org/Presentation`の`description_component`、アイコンは`/Verse.org/SceneGraph`の`icon_component`です。同じ役割を自作すると、名前が衝突したり、エディターの設定が無視されたりします。

digestは、ローカルのVerseプロジェクトの`Digests`配下や、`*.digest.verse`にあります。

### 2. 継承できない標準componentは公開Setterで実行時に書く

`fort_trace_weapon_component`などは`class<internal>`で、値も`var<private>`なのでoverrideできません。武器の性能は、公開のSet系関数で実行時に書きます。書かない項目は、開始時に覚えておいたデフォルト値へ戻します。

`fort_projectile_component`は継承できます。ただ、継承元のSpeedなどのデフォルト値はVerseで変えられないので、プレハブ側で設定してください。

また、`fort_projectile_component`の`GetInstigator[]`を派生の`OnSimulate`の先頭で呼ぶと、まだ値が入っておらず失敗することがあります。`Sleep`を挟んで読むと取れました。2026-09の投稿時点の話で、原因は処理順とみられます（未検証）。

`AddComponents`やrarity componentの付け外しのような巻き戻せないAPIは、`<transacts>`の失敗コンテキストの中で呼ばないでください。

`AddComponents`に渡すのは、そのentityを指定して作ったcomponentだけです。別のentityへの付け替えは、v44.00でサポート外です（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)の6）。

`SetPresentableToPlayers`も効果指定子が無いので、`<transacts>`や失敗コンテキストの中では呼べません。宣言は`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`です。

### 3. レイキャストはFindSweepHits（点の掃引）で代用

```verse
# 断片
# 自前ヘルパー（公式 API ではない）: entity かその祖先が agent ならそれを返す。キャラクターと持ち物の判定に使う
(E:entity).FindRootAgent<public>()<decides><transacts>:agent =
    if (A := agent[E]) then A else E.GetParent[].FindRootAgent[]

FindGroundBelow(Start:transform, Length:float)<transacts>:?vector3 =
    var Best:?sweep_hit = false
    for:
        Hit : Entity.FindSweepHits(vector3{Up := -Length}, Start, collision_point{})
        Hit.TargetVolume.Collidable?
        not Hit.TargetComponent.Entity.FindRootAgent[]
    do:
        if (Cur := Best?, Cur.SourceHitDistance <= Hit.SourceHitDistance) {} else { set Best = option{Hit} }
    if (H := Best?) then option{Start.Translation + vector3{Up := -H.SourceHitDistance}} else false
```

点を下へ掃引して、地面の位置を探すコードです。当たった中から`SourceHitDistance`がいちばん小さいものを選んでいます。FindRootAgentは公式APIではなく自前のヘルパーで、キャラクターと持ち物を除外するために使っています。

`entity`には`GetAgent`がありません。`GetAgent`は`fort_character`などのメソッドです。entityからagentを取るには、`agent[Entity]`のキャストか、componentを回して`fort_character[C].GetAgent[]`を使います（[VolumeZoneDesign](VolumeZoneDesign.md)の3）。祖先まで辿る場合は、上のような自前ヘルパーを書きましょう。

ヒットの順番はdigestに書かれていません。「距離順」とした記録もありますが、本当にそうかはまだ確かめていません。位置はContactPositionを使わず、「始点からSourceHitDistance分」で出してください。

v43では、**当たったメッシュを取る**こともできます。`overlap_hit`と`sweep_hit`に、`SourceMeshHandle`と`TargetMeshHandle`（`mesh_part_handle`）が入りました。

`TargetMeshHandle.GetComponent[]`は当たった`mesh_component`（`TargetComponent`と同じもの）、`TargetMeshHandle.GetEntity[]`は相手のentityです。`SourceMeshHandle.GetComponent[]`は自分側のメッシュを返します。OverlapでもSweepでも取れました（確認済み（v43.00））。

handleの型は`<epic_internal>`なので、自分では作れません。`GetComponent[]`や`GetEntity[]`は、アクセスできない相手だと失敗するので、失敗コンテキストで読んでください。

```verse
# 断片
for:
    Hit : Entity.FindOverlapHits()
    Mesh := Hit.TargetMeshHandle.GetComponent[]
    Other := Hit.TargetMeshHandle.GetEntity[]
do:
    OnTouched(Other, Mesh)
```

1つのentityに立方体と球の2つのメッシュを付けて重ねても、ヒットは立方体の1件だけでした（確認済み（v43.00））。どのメッシュが判定に使われるかの規則は、まだ分かっていません。メッシュごとに当たりを分けたい場合は、子entityを分けましょう。

除外するものは、非衝突のVolume、キャラクターとその持ち物、置こうとしている物自身の子孫です。

`collision_capsule.Length`にも注意が必要です。**両端の半球を含めた全長です**（確認済み（v43.00））。中心から上下に届く長さは`max(Length / 2, Radius)`でした。digestのコメントには「両端の半球の中心同士の距離」とあるので食い違いますが、実機の方を正としてください。

中心を床の上から下へ掃引して、床に触れたときの高さを測ると、こうなりました。R40・L100は50、R20・L100は50、R40・L0は40、R40・L200は100、R10・L0は10です。

足元から高さH、半径Rの体にする場合は、`Length = Max(H, 2R)`にして、中心を足元 + H/2にします。`Length = H − 2R`にすると下端が足元よりR上になって、体がR − 余白ぶん床にめり込みます。

`FindOverlapHits`は床も重なりとして返すので、移動先の判定には向きません。足元の高さのレイは段差を壁と誤検出するので、高さを上げてください。

置いてあるentityを**動かした直後**は、同じフレームのOverlapやSweepに新しい位置が反映されるとされています。実機では確かめていません。反映されるなら、移動と判定の間のSleepは要りません。**同じフレームに追加した**entityについては確かめていません（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)の4）。

静止する、当たらなくなる、といった物理の結果は、Sleepの秒数で待たないようにします。Sleepだけでは、物理とVerseのタイミングが揃わないことがあるからです。「条件をポーリングして、タイムアウトしたらfalse」の形にしましょう。

```verse
# 断片
AwaitUntil(Check:type{_()<transacts>:logic}, MaxSeconds:float)<suspends>:logic =
    var Elapsed:float = 0.0
    loop:
        if (Check()?) then return true
        if (Elapsed >= MaxSeconds) then return false
        Sleep(0.1)
        set Elapsed += 0.1
```

#### 使用例: 開始時に地面へ下ろす

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 下に向けて点を掃引して、いちばん近い地面に entity を下ろす
snap_to_ground_component := class<final_super>(component):
    @editable
    SearchLength:float = 2000.0

    OnSimulate<override>()<suspends>:void =
        Sleep(0.5)
        Start := Entity.GetGlobalTransform()
        if (Drop := FindGroundDistance[Start]):
            Landed := transform:
                Translation := Start.Translation + vector3{Up := -Drop}
                Rotation := Start.Rotation
                Scale := Start.Scale
            Entity.SetGlobalTransform(Landed)
        else:
            Print("no ground")

    FindGroundDistance(Start:transform)<decides><transacts>:float =
        var Best:float = SearchLength + 1.0
        Downward := vector3{Up := -SearchLength}
        for:
            Hit : Entity.FindSweepHits(Downward, Start, collision_point{})
            Hit.TargetVolume.Collidable?
            Hit.SourceHitDistance < Best
            not IsIgnored[Hit.TargetComponent.Entity]
        do:
            set Best = Hit.SourceHitDistance
        Best <= SearchLength
        Best

    # 自分とその子、キャラクターとその持ち物は地面扱いしない
    IsIgnored(Target:entity)<decides><transacts>:void =
        if:
            Target <> Entity
            not agent[Target]
            not Target.GetComponent[possessable_component]
        then:
            IsIgnored[Target.GetParent[]]
```

宙に浮かせて置いたentityに付けると、0.5秒後に、entityの原点が真下の地面に来るように下ろします。当たった中からいちばん近い距離を選び、非衝突のVolumeとキャラクターは除いています。点の掃引は自分のメッシュにも当たりうるので、自分とその子も除きます。`Collidable`がfalseの床には人が乗れますが、このサンプルは地面に数えません。移動先はContactPositionではなく、始点と`SourceHitDistance`から出しています。

### 4. 自前移動は先にSweepで当たりを調べて反射

移動する量を、先に`FindSweepHits(Displacement)`で調べます。当たれば`V - 2(V·N)N`で反射して、当たらなければ`SetGlobalTransform`します。DeltaTimeは`GetSimulationElapsedTime`の差（最小0.001）です。

### 5. 担当軸を分けた移動componentを重ねて合成

軌道（Forward/Left）、上下（Up）、回転を、それぞれ別のcomponentにします。どれも毎フレーム`GetLocalTransform()`を読んで、自分の担当だけ書き換えて`SetLocalTransform`します。

担当が重ならないので、同じentityに重ねると動きが合成されます。時間は経過時間から計算すれば、誤差が積み重なりません。

### 6. keyframed_movement_component

`keyframed_movement_delta{Transform, Duration, Easing}`の配列を、`SetKeyframes(array{...}, pingpong_keyframed_movement_playback_mode{})`で渡します。`loop_`版と`oneshot_`版もあります。

デルタのScaleは`vector3{}`（ゼロ）にします。`PlayOnStart=false`にして、別のcomponentから`Play()`や`Pause()`してください。毎フレーム位置を同期しなくても、全員の画面で滑らかに動きます。

開いた位置で保持している間は、SetGlobalTransformでは戻りません。Stopで戻るかどうかは記録が分かれています。digestの説明は「初期状態に戻す」ですが、v44.00の実機で移動の途中に呼んだときは、その場に止まりました。どちらでも困らないように、戻したい場合は、現在位置から配置位置への差分デルタを、短時間のoneshotで再生してあげます。

### 7. ライトは基底で取るか派生で取るか

`GetComponent[light_component]`なら、どの種類のライトでも`ColorFilter`を操作できます。ただし、基底の型で引いて派生が返るかは、digestに記述が無く、まだ確かめていません。

`Intensity`やoption型の`AttenuationRadius`は、`sphere_light_component`などの派生を名指しで取る必要があります。他の種類では何も起きません。

### 8. インタラクトの条件付け

派生で`CanInteract<override>(Agent)<decides><reads>`に条件を足します。`InteractMessage`もCanInteractで失敗させれば、「Cannot Interact」の文言自体が出ません。

ただ、デフォルトの文字が出る場合もある、という記録があります。プレイヤー単位で確実に隠したい場合は、[RuntimeEntityConstruction](RuntimeEntityConstruction.md)の3を見てください。状態でプロンプトを切り替えるなら、`InteractMessage<override>(Agent)<reads><decides>:message`を使います。

人ごとのクールダウンは、`interactable_cooldown_per_agent`の`GetRemainingDurationForAgent(Agent)`と`SetRemainingDurationForAgent(Agent, 秒)`で読み書きします。どちらもv43の`<transacts>`の関数です。

インタラクトしていない人にも設定でき、時間で減って、0を書けばすぐ解除されます。実測では、0の状態で5を設定すると1秒後に4になり、そこで0を設定すると0になりました（確認済み（v43.00））。

以前の`RemainingDuration`（`[agent]float`）は非推奨です。クールダウンを始めると、その人の進行中のインタラクトは取り消される、とdigestに書かれています。

### 9. Verseから変えられないアセット

エンジン標準の基本形状メッシュは、Verseの具象クラスが無いので、マテリアルを差し替えられません。同じ寸法のメッシュをプロジェクトに取り込んでください。

マテリアルパラメータは、MIの生成クラスを作って、型付きのフィールドに代入します。発光色は、1を超える値にすると光ります。

### 10. コリジョンは人ごとに変えられない

「下からすり抜けて上に乗れる」足場を作りたい場面があるかと思います。この場合は、メッシュは固いままにします。そして真下から上昇中のプレイヤーを、SetGlobalTransformで上面へ移してあげましょう。

ただしv44.00では、プレイヤーキャラクターのentityに`SetGlobalTransform`すると、カメラの向きも一緒に回ります（実機では未確認）。持ち上げるだけなら、今の`GetGlobalTransform()`のRotationを残して、Translationだけ変えてください。

### 11. メッシュをNPCのナビに含めるか（`CanAffectNavigation`、v43）

`mesh_component.CanAffectNavigation`は`var`のlogicで、デフォルトはtrueです。実行中にfalseを書いて読み返すと、falseになっていました。

digestの説明では、trueのメッシュのコリジョンがAIのナビに効きます（ポーンを止めるコリジョンも必要です）。falseのメッシュは、NPCが避けて通りません。サーバー側の値なので、複製されません。

書き換えた後にNPCの経路が実際に変わるかは、まだ確かめていません。見た目だけの小物や、NPCに押しのけさせたい物で使えそうな候補です。

v44.00では、経路そのものをVerseで求める`(entity).FindPath`（`/Verse.org/Navigation`、`@experimental`）も入りました。同じナビゲーションのデータを使うとみられます（未検証）。詳しくは[NavigationFindPath](NavigationFindPath.md)です。

### 12. 自前の当たり判定はレベルのStaticMeshを拾わない（確認済み（v43.10））

`FindSweepHits`などのScene Graphの判定で動かすと、entityとcreative_propには当たります。ところが、レベルに置いたStaticMeshのアクタは素通りしてしまいます。

これは設定では直せません（確認済み（v43.10））。コリジョンプロファイル（BlockAll / OverlapAll / QueryAndPhysics）、bGenerateOverlapEvents、bNotifyRigidBodyCollision、CanCharacterStepUpOn、bUseCCD、Movable、VerseTagMarkupの追加を試しました。

エンジン標準のStaticMeshActorも、自前インポートのメッシュ（凸包 / 単純コリジョンなし / Complex As Simple）も、どれも0件でした。

全部置き換えるのが大変な場合は、次の手があります。

- 代理を重ねる方法です。判定したいStaticMeshに、同じメッシュのmesh_componentを持つentityを、同じtransformで重ねます（元は残します）。自前インポートのメッシュもVerseのmesh componentとして使えて、当たります（確認済み（v43.10））。代理を非表示にしても当たるかは未検証です。
- 速度を与えるなどして、エンジンのキャラクター移動に任せる方法です。地形にもStaticMeshにも当たりますが、「座っている」演出のような姿勢は作れません。
- 動ける範囲をentityの箱（ワールド軸の半分の大きさ）で囲う方法です。毎ステップ行き先を箱の中に収めて、押し当てた方向の速度だけ0にします。箱は重ねて合成してもかまいません。

「範囲の外で使ったら最寄りの範囲から始める」作りは、最寄りが壁の向こうの別エリアだと、実質テレポート（壁抜け）になります。範囲にエリアを持たせて、開始時のプレイヤーと同じエリアの範囲だけを候補にしましょう。移動中は候補を増やしません。範囲が0件なら挙動を変えません。ここはビルドを通すところまでしか確かめていません。

開始時に重なっている物は、**全部**無視してください。1つしか無視しないと、2つ以上あるときに交互に当たり続けて動けませんでした（確認済み（v43.10））。

ただ、重なりを無視する1歩では、床を抜ける可能性があります。真下の地面を毎フレーム別に探して、「地面＋すき間」より下へ行かせないようにします。

椅子のような当たり判定のある乗り物に乗せて動かす場合、真下の探索が乗り物自身に当たる可能性があります。少し下（たとえば80cm下）から探してください。

探す位置は、「行き先の真下・真上」にします。「動く前の真下」ではありません。天井も同じように探して、体の上端に余白を足した手前で止めます。この部分はコードを読んで考えたもので、確かめていません。

ちなみに、デフォルト値を変えても、配置やプレハブで上書きされている欄には効きません。

### 13. 実行時にentityの名前は読めない（ビルドで確認（v43.10））

Verseからentityのアウトライナー名は読めません。v44.00のdigestにも、名前を読むAPIはありません。

v44.00から、新しく作るentityやprefabの名前はVerseの識別子の規則に従うので、空白や先頭の数字は使えません。v43.12までは、こうした規則はありませんでした。

名前が必要な場合は、配置のときにラベルのcomponentを付けておきましょう。種類はenumか`@editable`の値で持たせて、文字列では判定しません。

ただし、全部のentityにラベルを付けると、レベルの外部ファイルが大量に保存し直されます。変更一覧にもたくさん出るので注意してください。

### 14. entityのスケールをVerseで掛けると足元が浮く（未検証: コードと画像からの見立て）

スポーンのときにentityのスケールを倍率で掛けると、体の中心を基準に拡大されて足元がずれ、「浮いて」見えました。NPCの大きさはキャラクター定義のScaleモディファイアで決めて、Verseでは変えないでください。

### 15. 公式ドキュメント・リリースノートの補足（公式ドキュメント。実機では見ていない）

- **interactableの修正（v44.00）**: 距離の外から使える、開始前に無効にすると有効にならない、実行時に足すと使えない、の3件です（[InteractableComponentFixes](InteractableComponentFixes.md)）。
- **ポーンのentityの原点**: v44.00で、島の設定に原点（GroundかCenter）が足されました。新しい島はGround（足元）、既存の島はCenter（中心）がデフォルトです。キャラクターの位置から足元を出す式は、この設定で変わる可能性があります。
- **アセット由来のcomponentのクラス**は、アセットを取り込んだ後にVerseをビルドすると生成されます。ビルドにはVerseのcomponentが最低1つ必要です。クラスは`Assets.digest.verse`に出ます。
- **entity prefab（インポート時のCreate Prefab）**: glTF / USD / FBX / OBJの取り込みで有効にすると（デフォルトでON）、階層を保ったprefabができます。**entity prefabは再インポートできません**。メッシュやテクスチャだけの変更は、そのアセットだけ再インポートしてください。階層が変わった場合は、取り込み直して新しいprefabを作ります。
- skeletal meshをprefabの中のcomponentにするには、「Project Settings > Verse > Use Skeletal Meshes as Mesh Components」をONにします。この場合は基準姿勢のまま動きません。
- 親子の階層は寿命も表します。祖先を破棄すると、子孫もすべて破棄されます。prefabの階層を回すと、子は親の中心を軸に回ります。
- グリッドのスナップは、アセットの大きさに対する相対値です。アセットを512 UUに揃えるとグリッドと合います。揃えない場合は、pivotかグリッドの設定を直してください。

## やりがちな失敗

標準componentと同じ役割のcomponentを自作することと、継承できない標準componentの派生を前提に設計することは、避けましょう。

## 確認したこと
- 確認済み（v43.00）: 当たったメッシュの取り方、メッシュが2つでもヒットが1件だったこと、`collision_capsule.Length`が全長であること、クールダウンの読み書き。
- 片側だけ確認（v43.00）: `CanAffectNavigation`に書いた値が読み返せること。
- 確認済み（v43.10）: 自前の判定がレベルのStaticMeshを拾わないこと、代理のmesh componentなら当たること、重なりは全部無視する必要があること。
- ビルドで確認（v43.10）: 実行時にentityの名前を読めないこと。
- digestが元: `SetPresentableToPlayers`の宣言、`GetAgent`がentityに無いこと、インタラクトや`CanAffectNavigation`の説明。
- 公式ドキュメントやリリースノートが元（実機では未確認）: カメラの向きが回る件、15の内容。
- 未検証: ヒットの順番、同じフレームの反映、`GetInstigator[]`の原因、NPCの経路の変化、基底の型で引いて派生が返るか、14の足元が浮く原因。

## 関連
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [NavigationFindPath](NavigationFindPath.md)
- [ComponentLifecycle](ComponentLifecycle.md)
