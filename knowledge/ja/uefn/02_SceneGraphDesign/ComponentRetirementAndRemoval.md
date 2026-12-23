# component の廃止・撤去・未使用判定（クラスを残す、外す順序、棚卸し）

> 要約: いらなくなったcomponentのクラスを消したらレベルの配置まで外れた、とならないように、残し方と消す順番、未使用の確かめ方をまとめます。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

componentのクラス本体や`@editable`、enumを消すと、レベルやprefabに置いたcomponentが、保存時に配置から外れます。消えるか残るかは一定しません。そのため、使えなくなった機能は「クラスと欄を残して中身だけ無効にする」のが安全です。

中身が使えなくなるcomponentは、experimental APIの廃止や非推奨で出てきます。たとえば、v43.10でカメラのmodifierが`epic_internal`になりました。v44.00では、`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`や、`fort_skydive_component`の古い速度フィールドが削除されています。

v44.00のMCPでentityやprefabを操作する場合は、`EntityEditor.SceneGraphEditorSubsystem`を使います。
`AddComponent` / `RemoveComponent` / `ListEntities` / `GetComponents` / `ApplyPrefabEdits`などがそろっています。v43.12までは、`ValkyrieToolset.EntityToolset`（`FindEntities` / `GetComponentProperty`など）と`ValkyrieToolset.PrefabToolset`でした。

下の手順に出てくる古い名前は、次のように読み替えてください。`FindEntities`は`ListEntities`です。プロパティの読み書きだった`GetComponentProperty` / `SetComponentProperty`は、`EditorToolset.ObjectToolset`の`GetProperties` / `SetProperties`（valuesはJSON文字列）になります（[05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)）。

また、「オフのまま置いてある機能」を消すときに、どこから参照されているかを1方向の調査だけで決めると、レベルを壊してしまいます。

## 消し方の手順

### 1. 使えなくなった機能は中身だけ無効にする
クラス・フィールド・`@editable`・enumは残して、APIを呼ぶ部分だけをコメントアウトします。そのモードを選んだときは、Printで「無効」と知らせてあげましょう。配置済みのcomponentが保存時に外れず、将来戻すこともできます。

experimentalの洗い出しは、digestの`@experimental`宣言と、全部の`.verse`を突き合わせれば機械的にできます。同じ名前の自作変数が誤って引っかかるので、そこは除いてください。`using`ごとコメントアウトすると、呼び出し側まで含めて直せます。

後で消す整理は、別の作業にします。レベルとprefabに実体がないことをMCPで確かめてから、下の2の順で消しましょう。参照が切れて検証が落ちそうなものも、同じ理由で残しておきます。

ちなみに、experimentalを切った状態では、MCPの`RemoveComponent`が該当クラスを「class filterで除外」と拒否しました。このときはエディタ内Pythonで取り除いて、`ApplyPrefabEdits`とパッケージの保存まで行いました。

戻す前提で一時的に外す場合は、prefabなどアセット側の変更がVerseの巻き戻しでは戻らないことに注意してください。Contentの外にバックアップを置いておきます（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)）。

#### 使用例: 中身だけ止めたcomponent

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 使えなくなった機能。クラス・enum・@editable は残して、中身だけ止める
camera_damping_mode := enum:
    Off
    Rotation
    Translation

camera_damping_component := class<final_super>(component):
    @editable
    Mode:camera_damping_mode = camera_damping_mode.Off

    @editable
    DampingStrength:float = 1.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mode <> camera_damping_mode.Off):
            Print("camera_damping_component is disabled")
            # 以前はここで API を呼んでいた
```

クラス名、enum、`@editable`の欄は以前のまま残し、APIを呼んでいた部分だけを外した形です。配置済みの値はそのまま読めるので、Off以外を選んでいた場所は開始時のログで分かります。

### 2. 実際に消すときの順番
1. レベルのentityから、そのcomponentをMCPで外します。
2. 変更したパッケージだけを保存して、読み戻します。
3. 最後にクラスを消します。

`Enabled=false`のまま付いているcomponentのクラスだけを消すと、配置が壊れます。

prefabから来たentityは、レベル上で1つずつ消しても戻ってきます。prefab本体から消して、配置先へ反映してください。インスタンスだけの上書きは消えてしまうので、先にprefab本体へ寄せておきます。

entityを消すときは、そのentityを指す参照がレベルの別の場所に残っていないか、全体を調べましょう。消した親entityのVolumeを指す「状態の区画」用の自作componentが、別のentityに残っていた例があります。この場合は、見つけたcomponentだけを外します。

ルートのentityを削除すると、自身のパッケージとレベル側の両方がdirtyになります。両方を保存して、更新時刻と内容で確かめてください。テストで汚した受け箱のentityは保存しません。

### 3. abstractにしたクラスはMCPで外せない
配置済みのcomponentクラスを`abstract`に変えると、MCPは「The component class ... is abstract」と拒否しました（v43.12までの`EntityToolset`での確認です）。

基底を抽象にして派生を作る設計変更では、entityを作り直すことになります。子entityを削除して再作成し、参照を書き直して読み戻してから、umapが汚れていないか確認してください。

配置する前に設計を決めておくほうが、ずっと楽です。手順は[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)の9と、[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)の6を見てください。

### 4. 未使用かどうかは3方向で確かめる
`@editable ...:logic = 既定`のようなトグルが「どこでもオフ」と言えるのは、次の3つがそろったときだけです。

1. レベル上の全entityの現在値をMCPで読みます（entityを再帰で列挙 → componentの一覧 → プロパティの読み取り）。
2. `.uasset` / `.umap`を調べます。`__verse_0x<hash>_<名前>`は、既定値から変えた欄にだけ現れます。上書きのない`@editable`は、消しても名前を変えても失われるものがありません。
3. CSV・JSON・Pythonが書き込む欄を調べます。そこにだけ現れるトグルがあります。

実行時に出すprefabに同じcomponentがないかも、確かめておきましょう。

MCPの走査には見落としがあります。入力アクションの中の入力キーのように`@editable`の中に入れ子で置かれたVerseのインスタンスや、外部オブジェクト内のcomponentです。これを見落として未使用クラスを削除し、レベルを壊した例があります。エディタの全オブジェクトを走査するか、アセットの中身を検索してください。

結果は、component全体がオフ、機能の一部がオフ、方式の切り替え、デバッグ用、のように分類して扱います。外す順番は、Verseの参照がないものが先で、一部あるものが後です。旧設計の残りのように判断が割れるものは、消さずに質問してください。

prefabに埋め込まれたアセット（アニメーションなど）は、MCPで別のcomponentに移すと失う恐れがあります。こちらはまだ確認していません。移すなら「読む → 付ける → 読み戻す → 保存して保存ファイルも確認」の順にして、ロックを事前に確かめましょう。

これから作る場合は、オフにできる機能を使う側のcomponentに詰め込まず、別のcomponentに分けるのがオススメです。付いていなければ既定値や機能オフで動くようにすると、付ける・付けないで選べます。

### 5. 削除候補の表に書く5点
外す前に、componentごとに次の項目を表にまとめます。

- 付いているentityのパス
- コード上の無効化フラグ
- ほかのVerseからの参照
- 外したとき困るか
- 外し方（entityごと / componentだけ / 子の装置を残すか）

アセットはmesh → anim → material → textureの順に、1個ずつ参照元を確認して消します。消した物に依存している所がないかを後で全体に確かめて、控えも残しておきましょう。

### 6. 消したり名前を変えたりするとプレースホルダーになる
ほかのprefabやレベルが使っているprefabを削除すると、UEFNは該当するオブジェクトをプレースホルダーに置き換えます。prefabの中で使われているVerseのcomponentクラスを、名前変更・削除したときも同じです。直すには、足りないものを元に戻すか、Data Recoveryツールでプレースホルダーを置き換えるか削除します。

プレースホルダーは保存済みの値を残したまま置かれますが、直すまで保存できません。ただ、これは最初に書いた「保存時に配置から外れる」という観察と食い違うので、要確認です。出る条件が違う可能性があるため、どちらが起きたかはエディタで確かめてください。

クラス名の変更は削除と同じ扱いになる、と考えて、変更する前に1と2の手順でレベルとprefabから外しておきましょう。

また、prefabはなるべく小さく作るのがオススメです。entityとcomponentが多いprefabはデータが重くなり、プロジェクトの問題の元になります。

## やりがちな失敗
- 配置済みのクラスを、レベルから外す前に消してしまう。
- レベルのentityに付いたcomponentだけを調べて「未使用」と判断する（入れ子のインスタンス・外部オブジェクト・CSV経由の書き込みを見落とします）。
- 配置済みのcomponentを`abstract`に変えてから、MCPで外そうとする。
- prefabから来たentityを、レベル側で1つずつ消す。

## 確認したこと
- 片側だけ確認: このページ全体。
- APIの削除はdigestの宣言をもとにしています。
- 片側だけ確認（v44.00）: MCPの操作が`EntityEditor.SceneGraphEditorSubsystem`にあること（ツール一覧で確認）。
- 片側だけ確認: 1の`RemoveComponent`の拒否と、3の`abstract`のクラスを外せないこと。
- 未検証: 4の、埋め込みアセットを別のcomponentに移すと失うかどうか。
- 6は公式ドキュメントの内容で、実機では見ていません。

## 関連
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
