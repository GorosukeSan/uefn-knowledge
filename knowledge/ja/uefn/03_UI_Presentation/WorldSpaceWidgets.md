# ワールド空間のウィジェット（3D UMG・プレイヤー別表示）

> 要約: 吹き出しや看板や名札を3DのUMGで出したら、小さすぎる、全員に見える、文言が書けない。そんなつまずきどころと回避策をまとめます。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」）

## 最初につまずくところ

WBPを作ると、3D用のentityクラス`<WBP名>_entity`が生成されます。これをスケール1のまま置くと、ものすごく小さくて見つけられないかもしれません。

また、`SetPresentableToPlayers`で特定の人にだけ見せる場合は、呼ぶ順番に気を付けます。レベルに配置したentityでは効かなかった、という観察もあります。順番に見ていきましょう。

## 表示するときの作り方

### 1. サイズはentityのスケールで決める

3D UMGの大きさは、entityのスケールで決まります。吹き出しは1だと小さすぎて、一覧板なら10程度です。生成するときのスケールは`@editable`で持たせておくと調整が楽です。

目安として、1200×700のWBPはスケール1で約31cm × 18cmです。これはウィジェットのboundsで、スケール16なら約5.0m × 2.9mになります。原点は右上の角なので、中央に置きたい場合は位置をずらしてあげます。

吹き出しはUMGではなく、板メッシュと生成したマテリアルインスタンスで作ることもできます（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）。

### 2. プレイヤー別表示は「生成 → SetPresentableToPlayers → AddEntities」を既定にする

```verse
# 断片
ShowSignFor(Player:player, Parent:entity):void =
    Sign := info_sign_entity{}                            # WBP から生成される <WBP名>_entity
    Sign.SetPresentableToPlayers(option{array{Player}})   # entity の拡張関数。親に加える前に呼ぶ
    Parent.AddEntities(array{Sign})
```

見せる相手ごとにentityを実行時に作り、親に加える前に`SetPresentableToPlayers(option{array{Player}})`を呼びます。呼ぶ場所は、イベントのハンドラや`OnBeginSimulation`など、見せたい相手が決まったところです。`info_sign_entity`はWBPから生成される型なので、このコードは型チェックできていない断片です。

順番を逆にして`AddEntities`の後に呼んだら、1フレームだけ全員に見えた、という観察があります。ただしこれは1件だけで、後に呼ぶ実装も複数あります。前に呼んでおけば問題は起きないので、迷ったら前にしておきましょう。

食い違いの詳細や、引数の意味と効果指定子は[02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)の3にまとめています。

この関数は効果指定子が無い（no_rollback相当）です。`if`の条件や`<transacts>`の関数の中では呼ばないでください（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の6）。

途中参加した人にも出したい場合は、`false`（全員）にせず、いつも対象の一覧を渡します。

#### 見せる相手ごとの書き方（断片）

```verse
# 断片: 親に加える前に呼ぶのは共通。引数だけが変わる
Sign.SetPresentableToPlayers(option{array{Player}})   # 1 人だけ
Sign.SetPresentableToPlayers(option{Players})          # 複数人（Players:[]player）。途中参加者にも出すなら、参加のたびに対象一覧を作り直して渡す
Sign.SetPresentableToPlayers(false)                    # 全員
```

1人だけなら、名札や個人向けの案内に使えます。複数人はチームなどで、全員に見せるなら引数を`false`にします。空の配列を渡すと、誰にも表示されません。

呼ぶ相手はcomponentではなくentityです。宣言は`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`です。

#### 使用例: 1人に1枚ずつ出して、抜けたら消す

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }

# 看板の作り方だけを派生に任せる（MakeSign で <WBP名>_entity を返す）
per_player_sign_component := class<abstract><final_super>(component):
    var Signs:[player]entity = map{}

    MakeSign<protected>(Viewer:player):entity

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Viewer : Playspace.GetPlayers()):
                ShowSign(Viewer)
            Joined := Playspace.PlayerAddedEvent().Subscribe(ShowSign)
            Left := Playspace.PlayerRemovedEvent().Subscribe(HideSign)
            defer:
                Joined.Cancel()
                Left.Cancel()
            Sleep(Inf)

    ShowSign(Viewer:player):void =
        if (not Signs[Viewer]):
            Sign := MakeSign(Viewer)
            # 親に加える前に、見せる相手を決める
            Sign.SetPresentableToPlayers(option{array{Viewer}})
            Entity.AddEntities(array{Sign})
            if (set Signs[Viewer] = Sign) {}

    HideSign(Viewer:player):void =
        if (Sign := Signs[Viewer]):
            Sign.RemoveFromParent()
        var Rest:[player]entity = map{}
        for (Key -> Sign : Signs, Key <> Viewer):
            if (set Rest[Key] = Sign) {}
        set Signs = Rest
```

使うWBPが決まったら、このクラスを継承して`MakeSign`で`<WBP名>_entity{}`を返します。最初からいる人と途中参加の人に1枚ずつ作り、親に加える前に見せる相手を決めます。抜けた人の分は消して、表からも外します。

### 3. レベル配置entityには効かない問題

v42までの観察では、この関数はレベル配置のentityに効かず、`AddEntities`で実行時に追加したentityにだけ効きました。そのため、判定用のメッシュやVFXまで実行時に生成していました。

v43.00で、複数entityでの不整合が修正されています。レベル配置のentityでも効くようになっていれば、実行時生成の回り道は要らないかもしれません。ここはまだ確認していません。

### 4. ビルボード

UE5のWidget Componentは、全員が同じ見た目と向きになります。プレイヤー別のentityであれば、向きを一人ずつ制御できます。

水平ビルボードにする場合は、カメラ（プレイヤー）方向のベクトルから縦成分を捨てます。そこから`MakeShortestRotationBetween`で回転を作り、毎フレーム設定してあげます。方向ベクトルの取り方は場面で変わるため、コード例は付けていません。

### 4b. Verseフィールドが生成クラスに出ないとき

WBPをアセットエディタで開いてから、Compile → 保存 → BuildAllの順に実行します。詳しい手順は[UMGVerseFieldBinding](UMGVerseFieldBinding.md)の7bを見てください。

### 5. 配置ごとに文言が違うだけなら、WBPを分けて文言を焼き込む

看板のように、置く場所ごとに固定の文言や色が違うだけであれば、Verseから書き込まない方法がオススメです。VerseフィールドとView Bindingを外した土台のWBPを1つ作って複製し、TextBlockのTextと色をWBP側で直接設定します。看板のentityは、それぞれの`<WBP名>_entity`で置きます。

というのも、書き込み用に持たせたVerseフィールドが、プロジェクトを開き直すと消えたことがあります。`<WBP名>`と`<WBP名>_entity`の両方の生成クラスから消えて、書き込むコードは3506（Unknown member）になりました。WBPのコンパイル・保存・`EditVerseField`・`AddVerseField`・開き直しのどれでも戻りませんでした（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)の8）。

この記録には、WBPをアセットエディタで開く手順が書かれていません。4bの手順を試すのであれば、焼き込みは必須ではないです。どちらが安定するかは比べていません。

また、`_entity`クラスのentityには、エディタで文言を書く場所がありません。EntityToolsetのcomponentプロパティにもObjectToolsetにも出ず、message型フィールドの既定値もMCPからは入りません。この点でも、文言はWBP側に持たせる方が扱いやすいです。

スコアや残り時間のように実行中に変わる表示は、2DのUI（player_ui）を先に検討してみてください。メッシュ＋マテリアル（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）という方法もあります。

焼き込んだ看板は、プレイ中に文字まで表示されました。ただ、長いタイトルは右端で切れ、本文は3〜4行目より下が看板からはみ出して切れました。文字サイズとWBPの大きさは、一番長い文言で確かめて決めましょう。

なお、エディタのシーンキャプチャには3D UMGが写りません。見た目はプレイ中に確認します（[05_Tooling_AIWorkflow/VisualReviewWithMcpCapture](../05_Tooling_AIWorkflow/VisualReviewWithMcpCapture.md)）。

### 5b. 開いた直後のビルドが失敗したら保存しない

プロジェクトを開いた直後のVerseビルドが失敗すると、その型を使うentityは仮の型（placeholder）で読み込まれます。位置・回転・スケールがずれて見えますが、この状態で保存しないでください。保存せずに開き直すと元に戻りました（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)）。

### 6. eventフィールドを持たせない

event型のVerseフィールドを持つWBPは、`_entity`クラスが生成されなくなる、とされています（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)の7）。こちらはまだ確認していません。3D用のWBPは表示専用にして、ボタンイベントは足さないでおくと安心です。

一方で、`_entity`も生成された例があります。実際にどうなっているかはdigestで確かめてください（[McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の「v44.10での違い」）。

## 確認したこと
- 片側だけ確認（v43.00、エディタのみ）: ウィジェットの大きさの目安と原点の位置。開き直すとVerseフィールドが消えたこと。`_entity`のentityに文言を書く場所がないこと。ビルド失敗後にentityがずれて見え、開き直すと戻ること。
- 片側だけ確認（v43.00、実機のみ）: 4bの手順でフィールドが出たこと。焼き込んだ看板の表示と、長い文言の切れ方。
- digest（v43.00）で確認: `SetPresentableToPlayers`の宣言。
- 要確認: `SetPresentableToPlayers`を呼ぶ順番。
- 未検証（v43以降で変わった可能性）: レベル配置のentityに効くかどうか。v43.00の修正は、出どころ（リリースノートか実機か）の記録がありません。
- 未検証: 焼き込む方式と4bの手順の安定性の比較。eventフィールドで`_entity`が生成されなくなること（版と確かめた方法の記録なし）。

## 関連
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
