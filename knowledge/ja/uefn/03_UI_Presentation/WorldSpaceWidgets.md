# ワールド空間のウィジェット（3D UMG・プレイヤー別表示）

> 要約: 吹き出しや看板や名札を3DのUMGで出したら、小さすぎる、全員に見える、文言が書けない。そんなつまずきどころと回避策をまとめます。
> 対象: UEFN v43.00

## 最初につまずくところ

WBPを作ると、3D用のentityクラス`<WBP名>_entity`が生成されます。これをスケール1のまま置くと、とても小さく表示されます。

また、`SetPresentableToPlayers`で特定の人にだけ見せる場合は、呼ぶ順番に気を付けます。順番に見ていきましょう。

## 表示するときの作り方

### 1. サイズはentityのスケールで決める

3D UMGの大きさは、entityのスケールで決まります。吹き出しは1だと小さすぎて、一覧板なら10程度です。生成するときのスケールは`@editable`で持たせておくと調整が楽です。

目安として、1200×700のWBPはスケール1で約31cm × 18cmです。これはウィジェットのboundsで、スケール16なら約5.0m × 2.9mになります。原点は右上の角なので、中央に置きたい場合は位置をずらしてあげます。

吹き出しはUMGではなく、板メッシュと生成したマテリアルインスタンスで作ることもできます（[Verseからマテリアルのパラメータを書く](MaterialParametersFromVerse.md)）。

### 2. プレイヤー別表示は「生成 → SetPresentableToPlayers → AddEntities」の順にする

```verse
ShowSignFor(Player:player, Parent:entity):void =
    Sign := info_sign_entity{}                            # WBP から生成される <WBP名>_entity
    Sign.SetPresentableToPlayers(option{array{Player}})   # entity の拡張関数。親に加える前に呼ぶ
    Parent.AddEntities(array{Sign})
```

見せる相手ごとにentityを実行時に作り、親に加える前に`SetPresentableToPlayers(option{array{Player}})`を呼びます。呼ぶ場所は、イベントのハンドラや`OnBeginSimulation`など、見せたい相手が決まったところです。`info_sign_entity`は、WBPから生成される型です。

順番を逆にして`AddEntities`の後に呼ぶと、1フレームだけ全員に見えることがあります。先に呼んでおきましょう。

引数の意味とエフェクト指定子は[02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)の3にまとめています。

この関数はエフェクト指定子が無い（no_rollback相当）です。`if`の条件や`<transacts>`の関数の中では呼ばないでください（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の6）。

途中参加した人にも出したい場合は、`false`（全員）にせず、いつも対象の一覧を渡します。

#### 見せる相手ごとの書き方

```verse
# 親に加える前に呼ぶのは共通。引数だけが変わる
Sign.SetPresentableToPlayers(option{array{Player}})   # 1 人だけ
Sign.SetPresentableToPlayers(option{Players})          # 複数人（Players:[]player）。途中参加者にも出すなら、参加のたびに対象一覧を作り直して渡す
Everyone:?[]player = false
Sign.SetPresentableToPlayers(Everyone)                 # 全員
```

1人だけなら、名札や個人向けの案内に使えます。複数人はチームなどで、全員に見せるなら、`?[]player`型の変数に`false`を入れて渡します（リテラルの`false`を直接渡すと3509になります）。空の配列を渡すと、誰にも表示されません。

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
        # まだいる人に届いた場合は、片付けない
        if (Entity.GetPlayspaceForEntity[].GetPlayers().Find[Viewer]):
            return
        if (Sign := Signs[Viewer]):
            Sign.RemoveFromParent()
        var Rest:[player]entity = map{}
        for (Key -> Sign : Signs, Key <> Viewer):
            if (set Rest[Key] = Sign) {}
        set Signs = Rest
```

使うWBPが決まったら、このクラスを継承して`MakeSign`で`<WBP名>_entity{}`を返します。最初からいる人と途中参加の人に1枚ずつ作り、親に加える前に見せる相手を決めます。抜けた人の分は消して、mapからも外します。

### 3. レベル配置のentity

v42までのセッションでは、この関数はレベル配置のentityに効かず、`AddEntities`で実行時に追加したentityにだけ効きました。見せる相手を絞りたい物は、実行時に生成します。

v43.00で、同じcomponentを持つ複数のentityに対して`SetPresentableToPlayers`の動きが一貫しない不具合が修正されています（リリースノート（v43.00））。レベル配置のentityに使うときは、見せない相手の画面でも、消えているかを見てください。

### 4. ビルボード

UE5のWidget Componentは、全員が同じ見た目と向きになります。プレイヤー別のentityであれば、向きを一人ずつ制御できます。

水平ビルボードにする場合は、カメラ（プレイヤー）方向のベクトルから縦成分を捨てます。そこから`MakeShortestRotationBetween`で回転を作り、毎フレーム設定してあげます。方向ベクトルの取り方は場面で変わるため、コード例は付けていません。

### 4b. Verseフィールドが生成クラスに出ないとき

WBPをアセットエディタで開いてから、Compile → 保存 → BuildAllの順に実行します。詳しい手順は[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の7bを見てください。

### 5. 配置ごとに文言が違うだけなら、WBPを分けて文言を直接書く

看板のように、置く場所ごとに固定の文言や色が違うだけであれば、Verseから書き込まない方法がオススメです。VerseフィールドとView Bindingを外した土台のWBPを1つ作って複製し、TextBlockのTextと色をWBP側で直接設定します。看板のentityは、それぞれの`<WBP名>_entity`で置きます。

というのも、書き込み用に持たせたVerseフィールドが、プロジェクトを開き直すと消えたことがあります。`<WBP名>`と`<WBP名>_entity`の両方の生成クラスから消えて、書き込むコードは3506（Unknown member）になります。WBPのコンパイル・保存・`EditVerseField`・`AddVerseField`・開き直しのどれでも戻りません（[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の8）。

消えたフィールドは、4bの手順（WBPをアセットエディタで開いてからビルド）で戻せます。4bで済むなら、文言をWBPに直接書かなくても大丈夫です。

また、`_entity`クラスのentityには、エディタで文言を書く場所がありません。EntityToolsetのcomponentプロパティにもObjectToolsetにも出ず、message型フィールドのデフォルト値もMCPからは入りません。この点でも、文言はWBP側に持たせる方が扱いやすいです。

スコアや残り時間のように実行中に変わる表示は、2DのUI（player_ui）を先に検討してみてください。メッシュ＋マテリアル（[Verseからマテリアルのパラメータを書く](MaterialParametersFromVerse.md)）という方法もあります。

WBPに文言を書いた看板は、プレイ中に文字まで表示されます。ただ、長いタイトルは右端で切れ、本文も看板からはみ出した行は切れます。文字サイズとWBPの大きさは、一番長い文言で確かめて決めましょう。

なお、エディタのシーンキャプチャには3D UMGが写りません。見た目はプレイ中に確認します（[05_Tooling_AIWorkflow/VisualReviewWithMcpCapture](../05_Tooling_AIWorkflow/VisualReviewWithMcpCapture.md)）。

### 5b. 開いた直後のビルドが失敗したら保存しない

プロジェクトを開いた直後のVerseビルドが失敗すると、その型を使うentityは仮の型（placeholder）で読み込まれます。位置・回転・スケールがずれて見えますが、この状態で保存しないでください。保存せずに開き直すと元に戻ります（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)）。

### 6. eventフィールドを持たせない

3D用のWBPは表示専用にして、ボタンイベントは足さないでおきましょう。

`<WBP名>_entity`が生成されているかは、digestで確かめられます（[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の「v44.10での違い」）。

## 関連
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)
- [Verseからマテリアルのパラメータを書く](MaterialParametersFromVerse.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
