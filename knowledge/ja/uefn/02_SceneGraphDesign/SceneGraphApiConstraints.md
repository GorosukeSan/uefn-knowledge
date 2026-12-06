# Scene Graph 標準 component / API の制約と回避（設計に効くもの）

> 要約: 設計判断に影響する Scene Graph の制約集。レイキャスト代替（`FindSweepHits` でヒットしたメッシュの取り方）、標準 component の継承不可、既存標準 component の流用、ライト・keyframed movement・インタラクトの癖（人ごとのクールダウン）、移動合成、メッシュのナビへの影響（`CanAffectNavigation`）、自前の当たり判定がレベルの StaticMesh を拾わない件。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとの印を優先する）

## 問題 / 背景
標準 component の制約を知らずに設計すると、継承前提・自作 component の重複・判定不能が後から判明する。

## 解決策

### 1. component を新設する前に標準 component を digest で探す
- 表示名・説明は `/Verse.org/Presentation` の `description_component`、アイコンは `/Verse.org/SceneGraph` の `icon_component`。同責務を自作すると名前衝突やエディター設定の無視が起きる。
- digest はローカルの Verse プロジェクトの `Digests` 配下や `*.digest.verse` にある。

### 2. 継承できない標準 component は公開 Setter で実行時に書く
- `fort_trace_weapon_component` 等は `class<internal>`・値は `var<private>` で override 不可。武器性能は公開の Set 系関数で実行時に書き、書かない項目は開始時に捕捉した既定値へ戻す。
- `fort_projectile_component` は継承できるが、継承元の既定値（Speed 等）は Verse で変えられないのでプレハブ側で設定する。
- 巻き戻せない API（`AddComponents`、rarity component の付け外し等）は `<transacts>` の失敗コンテキスト内で呼ばない。`AddComponents` に渡すのは、その entity を指定して作った component だけ（別の entity への付け替えは v44.00 でサポート外。[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の 6）。
- `SetPresentableToPlayers` も効果指定子がなく、`<transacts>` / 失敗コンテキストの中では呼べない（v43 digest の宣言 `(Entity:entity).SetPresentableToPlayers(Players:?[]player):void` で確認）。

### 3. レイキャストは FindSweepHits（点の掃引）で代用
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
- `entity` に `GetAgent` は無い（v43 digest の `GetAgent` は `fort_character` などのメソッド）。entity から agent を取るのは `agent[Entity]` のキャストか、component を回して `fort_character[C].GetAgent[]`（[VolumeZoneDesign](VolumeZoneDesign.md) の 3）。祖先までたどるなら上のような自前ヘルパーを書く。
- ヒットの順序は v43 digest に記述がない。「距離順」とした記録もあるが、上のコードは最小の `SourceHitDistance` を選んでいる。距離順かどうかは未検証。
- 位置は ContactPosition ではなく「始点＋SourceHitDistance 分」で出す。
- **当たったメッシュを取る（v43）**: `overlap_hit` / `sweep_hit` に `SourceMeshHandle` / `TargetMeshHandle`（`mesh_part_handle`）が入った。`TargetMeshHandle.GetComponent[]` が当たった `mesh_component`（`TargetComponent` と同じもの）、`TargetMeshHandle.GetEntity[]` が相手の entity、`SourceMeshHandle.GetComponent[]` が自分側のメッシュを返す。Overlap と Sweep のどちらでも取れた（確認済み（v43.00））。handle の型自体は `<epic_internal>`（自分では作れない）で、`GetComponent[]` / `GetEntity[]` はアクセスできない相手なら失敗するので、失敗コンテキストで読む。
```verse
# 断片
for (Hit : Entity.FindOverlapHits()):
    if (Mesh := Hit.TargetMeshHandle.GetComponent[], Other := Hit.TargetMeshHandle.GetEntity[]):
        OnTouched(Other, Mesh)
```
  - 1 つの entity に 2 つのメッシュ（立方体と球）を付けた相手に重ねても、ヒットは片方（立方体）の 1 件だけだった（確認済み（v43.00））。どのメッシュが判定に使われるかの規則は v43.00 時点で未検証。メッシュごとに当たりを分けたいなら、メッシュごとに子 entity を分ける。
- 非衝突 Volume、キャラクターとその持ち物、置こうとしている物自身の子孫を除外する。
- **`collision_capsule.Length` は両端の半球を含めた全長**（確認済み（v43.00））。中心から上下へ届く長さは `max(Length / 2, Radius)` だった。digest のコメント（「両端の半球の中心どうしの距離」）とは違うので、実機を正とする。
  - 実測（中心を床の上から下へ掃引し、床に触れたときの中心の高さ − 床の高さ）: R40・L100 → 50、R20・L100 → 50、R40・L0 → 40、R40・L200 → 100、R10・L0 → 10。
  - 足元から高さ H・半径 R の体にするなら `Length = Max(H, 2R)`、中心は足元 + H/2。`Length = H − 2R` にすると下端が足元より R 上になり、体が R − 余白ぶん床にめり込む。
- `FindOverlapHits` は床も重なりとして返すので移動先判定に不向き。足元高さのレイは段差を壁と誤検出するので高さを上げる。
- 置いてある entity を**動かした直後**の同じフレームの Overlap / Sweep には新しい位置が反映される、と v43 のリリースノートに書かれている。実機では未検証。反映されるなら、移動と判定の間の Sleep は不要。**同じフレームに追加した** entity については確かめていない（[RuntimeEntityConstruction](RuntimeEntityConstruction.md) の 4）。
- 物理の結果待ち（静止する、当たらなくなる）は Sleep の秒数で待たず、「条件をポーリングし、タイムアウトしたら false」の形にする。Sleep だけでは物理と Verse のタイミングが揃わないことがある。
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

### 4. 自前移動は先に Sweep で当たりを調べて反射
移動量を `FindSweepHits(Displacement)` で先に調べ、当たれば `V - 2(V·N)N` で反射、当たらなければ `SetGlobalTransform`。DeltaTime は `GetSimulationElapsedTime` の差（最小 0.001）。

### 5. 担当軸を分けた移動 component を重ねて合成
軌道（Forward/Left）・上下（Up）・回転をそれぞれ別 component にし、毎フレーム `GetLocalTransform()` を読んで自分の担当成分だけ書き換えて `SetLocalTransform`。担当が重ならないので同じ entity に重ねると動きが合成される。時間は経過時間から算出（累積誤差なし）。

### 6. keyframed_movement_component
- `keyframed_movement_delta{Transform, Duration, Easing}` を `SetKeyframes(array{...}, pingpong_keyframed_movement_playback_mode{})`（ほかに `loop_` / `oneshot_` 版。v43 digest）。デルタの Scale は `vector3{}`（ゼロ）。`PlayOnStart=false` にして別 component から `Play()` / `Pause()`。
- 全員の画面で滑らかに動く（毎フレーム位置同期しない）。
- 開いた位置で保持中は SetGlobalTransform で戻らず、Stop はキーフレーム設定前の初期状態へ飛ぶ。戻すには現在位置 → 配置位置の差分デルタを短時間 oneshot 再生する。

### 7. ライトは基底で取るか派生で取るか
`GetComponent[light_component]` なら全種類の `ColorFilter` を操作できる（基底の型で引いて派生が返るかは未検証。digest に記述が無い）。`Intensity` や `AttenuationRadius`（option 型）は `sphere_light_component` 等の派生を名指しで取る必要があり、他種では何も起きない。

### 8. インタラクトの条件付け
- 派生で `CanInteract<override>(Agent)<decides><reads>` に条件を足す。`InteractMessage` も CanInteract で失敗させると「Cannot Interact」の文言自体を出さない（ただし既定文字が出る場合もある記録あり。プレイヤー単位で確実に隠すなら [RuntimeEntityConstruction](RuntimeEntityConstruction.md) の 3）。
- 状態でプロンプトを切り替えるなら `InteractMessage<override>(Agent)<reads><decides>:message`。
- 人ごとのクールダウンは `interactable_cooldown_per_agent` の `GetRemainingDurationForAgent(Agent)` / `SetRemainingDurationForAgent(Agent, 秒)` で読み書きする（v43。どちらも `<transacts>`）。インタラクトしていない人にも設定でき、時間で減り、0 を書けば即解除になる（確認済み（v43.00）: 0 → 5 を設定 → 1 秒後 4 → 0 を設定 → 0）。旧 `RemainingDuration`（`[agent]float`）は非推奨。digest の説明では、クールダウンを始めるとその人の進行中のインタラクトは取り消される。

### 9. Verse から変えられないアセット
エンジン標準の基本形状メッシュは Verse の具象クラスが無くマテリアルを差し替えられない → 同寸法メッシュをプロジェクトに取り込む。マテリアルパラメータは MI の生成クラスを作って代入（型付きフィールドで設定）。発光色は 1 を超える値で光らせる。

### 10. コリジョンは人ごとに変えられない
「下からすり抜けて上に乗れる」足場は、メッシュを固いままにして、真下から上昇中のプレイヤーを上面へ SetGlobalTransform で移す方式で作る。
- v44.00 では、プレイヤーキャラクターの entity に `SetGlobalTransform` すると視点（カメラの向き）も一緒に回る（v44.00 のリリースノートでバグ修正として告知。実機では未確認）。持ち上げるだけなら、今の `GetGlobalTransform()` の Rotation を残して Translation だけ変える。

### 11. メッシュを NPC のナビに含めるか（`CanAffectNavigation`、v43）
- `mesh_component.CanAffectNavigation`（`var`、logic）。既定は true で、実行中に false を書いて読み返すと false（片側だけ確認（v43.00））。
- digest の説明: true のメッシュのコリジョンが AI のナビに効く（ポーンを止めるコリジョンも必要）。false のメッシュを NPC は避けて通らない。サーバー側の値で、複製されない。
- 書き換えたあと NPC の経路が実際に変わるかは未検証（v43.00 時点）。見た目だけの小物や、NPC に押しのけさせたい物で使う候補。
- v44.00 で経路そのものを Verse で求める `(entity).FindPath`（`/Verse.org/Navigation`、`@experimental`）が入った。同じナビゲーションのデータを使うとみられる（未検証）→ [NavigationFindPath](NavigationFindPath.md)。

### 12. 自前の当たり判定はレベルの StaticMesh を拾わない（確認済み（v43.10））
- `FindSweepHits` などの Scene Graph の当たり判定で動かすと、entity と creative_prop には当たるが、レベルに置いた StaticMesh のアクタは素通りする。
- 設定では直せない（v43.10 時点、確認済み（v43.10））: コリジョンプロファイル（BlockAll / OverlapAll / QueryAndPhysics）、bGenerateOverlapEvents、bNotifyRigidBodyCollision、CanCharacterStepUpOn、bUseCCD、Movable、VerseTagMarkup の追加、エンジン標準の StaticMeshActor、自前インポートのメッシュ（凸包 / 単純コリジョンなし / Complex As Simple）のどれでも 0 件。
- 全部を置き換えるのが重いときの手:
  0. 判定したい StaticMesh に、同じメッシュの mesh_component を持つ entity を同じ transform で重ねる（元は残す）。自前インポートのメッシュも Verse の mesh component として使え、当たる（確認済み（v43.10））。代理を非表示にしても当たるかは未検証。
  1. エンジンのキャラクター移動に任せる（速度を与えるなど）。地形も StaticMesh も当たるが、「座っている」演出のような姿勢は作れない。
  2. 動ける範囲を entity の箱（ワールド軸の半分の大きさ）で囲い、毎ステップ行き先を箱の中へ収め、押し当てた方向の速度だけ 0 にする。箱の重なりは合成してよい。
- 「範囲の外で使ったら最寄りの範囲から始める」は、最寄りが壁の向こう（別のエリア）だと実質テレポート（壁抜け）になる。範囲にエリアを持たせ、開始時のプレイヤーのエリアと同じ範囲だけを候補にする（移動中は候補を増やさない）。範囲が 0 件なら挙動を変えない（未検証: ビルドまで）。
- 開始時に重なっている物は**全部**無視する（1 つしか無視しないと、2 つ以上あるとき交互に当たり続けて動けなかった。確認済み（v43.10））。ただし重なりを無視する 1 歩では床を抜けうるので、真下の地面を毎フレーム別に探し、「地面＋すき間」より下へ行かせない。
- 乗り物（椅子など当たり判定のある物）に乗せて動かすとき、真下の探索は乗り物自身に当たりうる。少し下（例 80cm 下）から探す。探す位置は「動く前の真下」ではなく「行き先の真下・真上」にし、天井も同じく探して体の上端＋余白の手前で止める（未検証: コードの読みから）。
- 既定値を変えても、配置やプレハブで上書きされている欄には効かない。

### 13. 実行時に entity の名前は読めない（ビルドで確認（v43.10））
- Verse から entity のアウトライナー名は読めない（v43.10 時点。v44.00 の digest にも名前を読む API は無い）。
- v44.00 から、新しく作る entity / prefab の名前は Verse の識別子の規則に従う（空白・先頭の数字は不可。リリースノート（v44.00））。v43.12 までは名前に識別子の規則は無かった。名前が要るなら、配置時にラベルの component（種類を enum か `@editable` の値で持つもの）を付けておく。種類の判定に文字列を使わない。
- 全 entity にラベルを付けると、レベルの外部ファイルが大量に保存し直されて変更一覧に大量に出る。

### 14. entity のスケールを Verse で掛けると足元が浮く（未検証: コードと画像からの見立て）
- スポーン時に entity のスケールを倍率で掛ける方式は、体の中心基準で拡大されて足元がずれ、「浮いて」見えた。NPC の大きさは、キャラクター定義の Scale モディファイアで決め、Verse では変えない。

## アンチパターン
- 標準 component と同じ責務の component を自作する。
- 継承できない標準 component の派生を前提に設計する。

## 関連
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [NavigationFindPath](NavigationFindPath.md)
- [ComponentLifecycle](ComponentLifecycle.md)
