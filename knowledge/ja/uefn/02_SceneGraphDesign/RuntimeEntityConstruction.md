# 実行時の entity 生成・プレハブ・追従・後片付け

> 要約: 実行時に entity を組み立てる手順（`entity{}` → `AddComponents` → `AddEntities`）、プレハブの受け取り方、プレイヤー別表示（`SetPresentableToPlayers`）、他の entity への追従（`SetOrigin`）、生成物の確実な後片付けをまとめる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとの印を優先する）

## 問題 / 背景
- 生成した entity を保持しないと、セッション終了・機能停止で残骸が残る。
- プレイヤー別表示 `SetPresentableToPlayers` は、配置済み entity には効かず、実行時に追加した entity にしか効かないとされていた（v42 時点）。v43 以降で変わった可能性がある。
- インタラクト系 component の Enable / Disable は全員に効き、プレイヤー単位で無効化できない。

## 解決策

### 1. 組み立て手順
```verse
# 断片
Build(Parent:entity):entity =
    Child := entity{}
    Mesh := my_mesh{Entity := Child}            # component は所属 entity を指定して生成
    set Mesh.Collidable = false
    set Mesh.Queryable = false
    Extra:[]component = if (WithBob?) then array{bob_component{Entity := Child}} else array{}
    Child.AddComponents(array{Mesh} + Extra)    # 条件付き component は if 式で配列を切替
    Parent.AddEntities(array{Child})
    Child.SetGlobalTransform(TargetTransform)
    set Built += array{Child}
    Child
```
- 生成物は配列 / option で保持し、`OnEndSimulation` か `OnSimulate` の defer で `RemoveFromParent()`。
- まとめ役（Holder）entity を 1 つ作ってその下にぶら下げると一括削除できる（digest の `GetParent` のコメントに「親は子の寿命を管理し、親がシーンから外れると子 entity と component もまとめて外れる」とある）。
- `RemoveFromParent()` は削除ではなく「シーンから外す」操作。外した entity は `AddEntities` で入れ直せ、その時はライフサイクルのフックがもう一度呼ばれる（digest の `RemoveFromParent` のコメント）。
- シミュレーション中の親に足した子は、親と同じ段階まで追いつく（digest の `AddEntities` のコメント「親の状態に揃うまでライフサイクルを進む」）。
- component は**作ったときの entity にだけ** `AddComponents` する（digest（v44.00）の説明文）。別の entity への付け替え・entity 間の移動は、v44.00 ではログに `LogEntity: Error` が出るだけで、将来のバージョンで禁止されるとリリースノート（v44.00）で告知されている。付け先ごとに新しく作る（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の 6）。
  - 参考: v43.00 では、`RemoveFromEntity()` で外した component を別の entity に `AddComponents` しても付けられ、ログも出なかった（片側だけ確認（v43.00））。v43 のリリースノートでは、別 entity に付いている component への `AddComponents` に警告が出るようになった。
- transform_component のない entity に `SetGlobalTransform` / `SetLocalTransform` すると自動で付けてから設定する。構築時に GlobalTransform を入れても LocalTransform から計算した値で上書きされるので、構築時に位置を入れるなら LocalTransform 側に入れる（digest の `SetGlobalTransform` / `transform_component.GlobalTransform` のコメント）。ただしクライアントの `<predicts>` からは transform_component を足せない（digest（v44.00）→ [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md) の 9）。
- プレイヤーキャラクターの entity に `SetGlobalTransform` すると、v44.00 では視点（カメラの向き）も一緒に回る（v44.00 のリリースノートでバグ修正として告知。実機では未確認）。向きを変えたくないときは Translation だけ変えた transform を渡す。

### 2. プレハブは `?concrete_subtype(entity)` の @editable で受ける
```verse
# 断片
@editable
EffectPrefab:?concrete_subtype(entity) = false

Spawn():void =
    if (PrefabType := EffectPrefab?):
        Instance := PrefabType{}
        ...
```
option にしておくと未設定でもエディター上で破綻しない。
- プレハブ（entity の派生クラス）には直接コードを書かず、ロジックとデータは component に置く。プレハブの構造を組み替えてもクラスのリファクタリングが要らなくなる（公式ドキュメントでも強く推奨されている）。
- v43: 組み込み entity クラス（武器・held_item のテンプレート、Items / Weapons の個別クラス）の `<final>` が外れた。Verse で継承した派生を `AddEntities` で出せる（確認済み（v43.00））。`held_item_template` の派生には `item_component` などの component が自動で付くが、Weapons の個別クラスの派生には武器の component が付いていなかった（詳細は [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md) の 6）。
- entity / prefab の名前は Verse の識別子の規則に従う（空白を含む `Door 01` や数字で始まる `1stDoor` は不可）。v44.00 では新しく作るものから適用され、既存のものは後で移行が求められる（リリースノート（v44.00））。名前を MCP やスクリプトで付けるときも、英字で始まり英数字と `_` だけの名前にする。v43.12 までは名前に識別子の規則は無かった。
- v43 のリリースノートの「テンプレートから作ったプレハブを親クラスにキャストできる」は未検証（v43.00 時点で実機未確認）。プレハブ受けの型を `held_item_template` などの親にする設計は、キャストを確かめてから使う。

### 3. プレイヤー別表示（SetPresentableToPlayers）: 未検証（v43 以降で変わった可能性）
- v42 までの記録: 配置済み entity には効かず、`AddEntities` で実行時に追加した entity にのみ効く。v43 で「複数エンティティでの不整合」が修正されたため、配置済み entity でも効くかは再検証が要る。
- 引数の意味（v43 digest の宣言）: **entity の拡張関数** `(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`（component には呼べない）。**`false` は全員に見せる、`option{array{}}` は誰にも見せない**。`GetPresentableToPlayers()<transacts>` で現在値を読める。Set には効果指定子がないので、`<transacts>` の関数や `if` の失敗コンテキストの中では呼べない。`MinUploadedAtFNVersion := 3800`。
- 「中にいる人には Volume を見せない」は、本物の Volume を `Visible=false`（Queryable は残す）にし、見た目専用 entity（Collidable/Queryable=false）を実行時に作って出し分ける。
- 途中参加者を正しく扱うため、`false`（全員）ではなく**常にプレイヤー一覧を渡し**、参加/退出・入退場のたびに再計算する。
- 呼ぶ順序（要確認）: 一方の実装は「親に加える**前**に `SetPresentableToPlayers(option{array{Player}})` を呼ばないと 1 フレームだけ全員に見える」とし、他方は `AddEntities` 後に呼んでいる（後者の 1 つは「見せる相手を先に決めてから再生する」として VFX の再生前に呼ぶ）。実機でのプレイヤー別表示は未検証。digest からは決着せず（子 entity に継承されるかも未記載）、どちらでも壊れない書き方として、前に呼ぶ方を既定にする。[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)（3D UMG での使い方）も同じ扱い。実機で確かめる観点: 子に効くか / 配置済みに効くか / AddEntities の前後で違うか。
- プレイヤー単位で会話可否を変えたいインタラクトも、判定 entity（非表示・すり抜けの箱メッシュ＋インタラクト派生）をラウンド開始時に生成し、出し分ける。

### 4. 親子にせず位置だけ追従させる（SetOrigin）
```verse
# 断片
Follower := entity{}
Root.AddEntities(array{Follower})       # SimulationEntity 配下に追加
Follower.SetOrigin(Target)              # Target はキャラクター entity や動く物（entity をそのまま origin にできる）
Follower.SetLocalTransform(LocalOffset)
```
- 掴んだ点・ロープのビーム・プレイヤー装飾品などに使う。外すときは `RemoveFromParent()`。
- v44.00 で `entity` が `origin` を実装した（`GetTransform<override>` が entity の global transform を返す。`@available{MinUploadedAtFNVersion := 4400}`。digest（v44.00））。v44.00 以降にアップロードするプロジェクトでは、上のように entity を直接渡せる。実行時の挙動は未検証。v43.12 までは `entity_origin{Entity := Target}` でしか entity に追従できなかった。
- `entity_origin{Entity := Target}` も v44.00 で使える（v44.00 の digest では非推奨の印は付いていない）。新しいコードは entity を直接渡す形にする。
- `ResetOrigin()` で親基準に戻る。A が B を、B が A を基準にする循環は SetOrigin が失敗する。
- クライアントの `<predicts>` からは、entity 以外の origin に従う transform の読み書きが拒否される（digest（v44.00）の説明文）。entity を origin にしておけば、この制限にかからない。
- vehicle に付けた entity（`entity_origin` 経由を含む）が消えたりカクついたりする不具合は v44.00 で直った（リリースノート（v44.00）。実機では未確認）。
- 同じフレームのクエリ反映:
  - **すでに置かれている entity を動かした直後**の同じフレームの Overlap / Sweep には、新しい位置が反映される（入れるときも出すときも）と v43 のリリースノートに書かれている。実機では未検証。反映されるなら、移動とクエリの間の `Sleep(0.0)` は不要になる（v42 までは追従の各段の間に `Sleep(0.0)` を挟む実装があった）。
  - **同じフレームに追加した entity**（追加してすぐ動かす、親を動かす、追加してすぐ外す）については、反映されるかを確かめていない。「追加 → 動かす → すぐ判定」の間には `Sleep(0.0)` を残しておくと安全。
  - 生成直後・テレポート直後の同じフレームに物理（SetDynamic）を有効化するときも、1 フレーム待ってからにしておくと安全。

### 5. 生成直後の当たりに頼らず、置いた位置で判定する
スポーンした瞬間の当たりに頼らず、必ず「置いた位置」で判定させる設計にする。

### 6. 予約・借用は生成物側の OnEndSimulation で返す
手続き的配置で範囲を借りる（グリッド予約など）場合、生成した entity に「生成物」component を付け、その `OnEndSimulation` で借りた分を返す。範囲外・破壊・停止のどの経路で消えても返し忘れない。

### 7. スケールではなく cm の @editable で大きさを持つ
基本形状メッシュ（原点中心 100cm 立方体）を判定に使う場合、配置スケールに頼らず `Radius` / `Height`（cm）を @editable にして生成時に適用する。底面を原点に揃える。

### 8. 付けられた直後に根を動かすと、子が親相対でずれたまま残る（確認済み（v43.00））
- ロードアウトのプレハブで付いた独自キャラクターで、根（体）の直下の子（見た目・粒・ライト・カメラ）の親相対の位置が、上方向に約 2 m ずれたまま残った（前後左右は 0）。毎回値が少し違う。体は床にあるのに、見た目がずっと浮いて見えた。
- 開始の 1 フレーム後に根を持ち主の位置へ動かす処理を切っても、ずれは同じだった（その移動だけが原因ではない）。
- 回避: 根の component の `OnBeginSimulation` で直下の子の `GetLocalTransform().Translation` を覚え、開始から 2 秒ほど毎フレーム、1 cm 以上ずれていたら位置だけ `SetLocalTransform` で戻す（向き・大きさはそのまま）。戻したあとは、その後の移動で子がずれることはなかった。
- 見つけ方: 子の `GetLocalTransform()` を 1 秒ごとに Print する。見た目の高さと体の高さを比べるだけでは、どちらがずれているか分からない。

### 9. 追加した直後の entity は原点にいる: 位置に依存する探索は「見つかるまで再試行」する（片側だけ確認）
- ある入口 component が、`OnSimulate` の最初に 1 回だけ近くの相手を探していた。相手の prefab は、別の component が `AddEntities` した「後」に `SetGlobalTransform` で配置されるため、探した時点では原点にいて見つからなかった。短い間隔で上限つきの再探索にして解決した（修正後に失敗ログが消えたことのみ確認）。
- 生成直後の位置・親子・component を前提にする探索は、生成と配置の順序に依存させない。

### 10. 「覚えた位置」を毎フレーム書き戻さない（片側だけ確認）
- 設置物の位置がおかしかった原因は、component が `OnBeginSimulation` でメッシュ付き entity の位置・向き・スケールを覚え、拡大縮小のたびに全部書き戻していたこと。prefab のルート自体にメッシュがあり、`AddEntities` → `SetGlobalTransform` で足元へ置いたあとに、置く前の位置へ毎フレーム戻された。
- 覚えるのはスケールだけにし、書くときは `GetGlobalTransform` で今の位置・向きを読み直してスケールだけ差し替える。同じ書き方の別の component も直した。確認は MCP での prefab 構造の確認と、修正後のビルドが通ることまで。実機は未確認。

### 11. 追従は `SetParent` の付け替えより `SetOrigin`（片側だけ確認）
- 子付け替えの瞬間に位置と状態がずれ、毎フレームの追従は 1 フレーム遅れた。常にワールド直下に置き、origin をキャラクターにして相対位置で入れる（4 の形）。足元追従をセッションとスクリーンショットで確認した。他プレイヤー視点は未確認。
- `SetOrigin` を外すと原点側へ飛ぶ問題は、外す前にワールド位置を取り、origin を解除したあとに同じ位置へ置き直すと回避できた。

### 12. 実行時に作る見えない箱で標準のインタラクト表示を出す（未検証: 届く距離は未測定）
- スマホのインタラクトのタッチボタンは、「インタラクトできる物を見ているとき」にしか出ない。範囲内でどこを向いても E で始める独自入力は、スマホで始められなかった。
- 標準の表示は、基本のインタラクタブル component の派生を付けた見えない箱メッシュを実行時に作り、`SetPresentableToPlayers` で見せる相手を絞る（レベル配置の entity には効かない）。箱が大きいとカメラが箱の中に入って表示が出ないので、一回りずつ大きい箱を重ねる。届く距離は公開資料に無く測れていない。

### 13. 当たり判定付きの足場は世界直下、携行中は子にして判定オフ（未検証）
- アニメ中に足場を生成するとき、判定が常に付いて回ると衝突し続ける。展開中は SimulationEntity 直下（判定あり）、展開後はキャラの子で判定オフ、降りたら世界へ戻して足場として残し、範囲の外で消す方針。消す前に世界へ移してから格納アニメを流す。実機では確かめていない。

### 14. 親を動かすと、離れた場所にいる子も一緒に動く（片側だけ確認）
- 板の上の entity をまとめて動かす際、親（仕組み一式）を動かしたため、板の外にあった子 entity も動き、入口判定が消えたように見えた。親が別の場所の子を持つ構成では、親の移動は子へ波及する。影響範囲を数えてから動かす。MCP で元位置へ戻して復旧できた。

## アンチパターン
- 生成物を保持せず放置する。
- 途中参加を考えず `SetPresentableToPlayers(false)` で全員表示に戻す。
- 配置済み判定メッシュを残したまま実行時判定を足す（視線を遮る）。
- 実行時に作って AddEntities する前に `GetSimulationEntity[]` を使う（必ず失敗する）。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
