# MCP ツールの読み書きで誤解しやすい挙動（v43.00〜v43.12 の追加分）

> 要約: MCPが「成功」を返したのに反映されていない、使っているアセットが0件と出る、`GetProperties`がまるごと失敗する、というときの原因と避け方をまとめました。
> 対象: UEFN v44.10（10 の一部。1〜9 は v43.12 まで） ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。エディタ・実機で観察した結果）

MCPの応答が「成功」でも、実際には見えていない、書けていない、副作用がある、ということがあります。呼び出しが成功したかと、読み戻した結果は、別々に確かめてください（[McpWriteVerification](McpWriteVerification.md)）。

このページは、[McpCapabilityMatrix](McpCapabilityMatrix.md)の表を補うものです。エディタと実機で実際に起きたことを、項目ごとに見ていきます。

### 1. アセットレジストリ系の読み取りはv43.00で当てにならない

`AssetToolset.GetReferencers`は、レベルに置いた配置物（`__ExternalActors__`）を参照元に数えません。多数置いたメッシュでも0件でした（v42.40では件数が出ていました）。Verseからの参照もレジストリに載らないので、使用中のテクスチャも空になります。

つまり、**0件でも未使用とは限りません**。消す前に、`.uasset` / `.umap` / `.verse`を名前で全文検索するか、UEFN PythonのAssetRegistryで調べてください。

ほかにも、次のようなことがありました。

- `TextureToolset.GetSize`は読み込まれている大きさを返します（未読み込みは32×32）。アセットのタグ`Dimensions`を読みましょう。重複の候補はタグ`FileMD5`で探します。
- `IsNaniteMesh`は、Nanite設定がオフのメッシュでもtrueになります。
- `FindAssets`の種類指定で、SkeletalMeshはclass filterに拒否されます。全アセットを出して`GetAssetClass`で選んでください（千個規模でも短時間で済みます）。
- `AssetRegistry.get_asset_by_object_path`が、v43.00では`SoftObjectPath`を受けなくなりました。文字列を渡す`EditorAssetLibrary.find_asset_data`を使います。

一方、v43.00からは`StaticMeshToolset.GenerateLods` / `SetQualityLevelMinLod` / `GetQualityLevelMinLod`、`AssetToolset.ValidateAssets` / `Delete` / `ReloadAsset`、`InsightsToolset.MemorySnapshotToolset`が使えるようになりました。トリガーとデバイスの接続を作る`AddEventBinding`も使えます。

### 2. `ObjectToolset.GetProperties`の癖

**読めないプロパティを1つでも頼むと、呼び出しごと失敗します**。`bAllowCullDistanceVolume`、ライトの`castDynamicShadows`、`visibilityBasedAnimTickOption`などです。失敗したら項目を1つずつに分けて読み、読めるものだけに絞りましょう。

また、**パスは参照をまたげません**（`paths do not cross object references`）。`behavior.GuaranteedDropItems`や`BodySetup.DefaultInstance.CollisionProfileName`は、1回では読めません。

いったん`["BodySetup"]`のように参照を取り、返ったオブジェクトを`instance`にして読んでください（例: `<Asset>:BodySetup_0`に`DefaultInstance.CollisionProfileName`）。それでも辿れない入れ子は、エディタ内Pythonで辿ります。コンポーネント配下のサブオブジェクトをrefPathに使うと、`not valid Object/BaseComponent`になることもあります。

### 3. 従来デバイスの設定は「値」と「`<名>_Override`」の2本立て

従来のデバイスは、値とは別のbool `<名>_Override`がtrueのときだけ、値が使われます。Pythonの`set_editor_property`で値だけを書いても反映されず、値は入ったのにOverrideがfalseのままになります。`DeviceToolset.SetClassicDeviceOption`なら、両方をまとめて扱ってくれます。

`ListClassicDeviceOptions`は、Overrideがfalseだと値が入っていても**空**で返します。保存データ（T3D）とMCPの2つの経路を突き合わせると、ずれが見つかります。

読み戻しは`ListClassicDeviceOptions`を使ってください。`GetProperties`で`bAllowItemDrop_Override`を直接読むと失敗します。

注意したいのは、**設定を書くと、ほかの欄が副作用で変わることがある**点です。重力を変えるゾーン系デバイスの開始時設定を書いたら、別の欄の値が桁違いに変わりました。

書く前に全部の欄を控えて、書いた直後と保存後に全欄を比べ、意図しない変更は戻してください。欄の名前はリストで確かめてから渡します（間違った名前だと読み取りも失敗します）。ほかの設定に依存している項目は、依存元のオプションを先に変えないと変更できません。

ちなみに「問題だ」と決めつけるのは、既定の値と比べてからにしてください。既定値を「使われていない値」と読み違えたことがあります。

### 4. 死んだイベントバインディングは`RemoveEventBinding`で消えない

送り元のデバイスが削除済みで存在しないバインディングや、イベント名が`None`のものは、`RemoveEventBinding`で削除できませんでした。

バインディングは、送り先アクタの`CachedGameplayEventBindings`に保存されています。メモリ上では、`trigger`のような送り先の関数プロパティの`EventSubscriptions`として見えます。

**消すものだけが入っていることを確認してから**、そのプロパティを空にして外してください。そのあと全デバイスを列挙し直して、0本になったかを確かめます。

### 5. componentの配置まわり

**`abstract`にしたcomponentは、MCPでentityから外せません**（`The component class ... is abstract`）。基底を`<abstract>`にして派生に分ける設計へ変えるときは、配置を先に直してください。

entityを作り直して参照を書き直し、読み戻して、umapが汚れていないかも確認します。配置する前に設計を決めておくほうが、ずっと安く済みます。

配置するときのcomponentのクラス名は、`/<プロジェクト>/_Verse.VerseCode-<Module>-<class名>`の形です。短い名前だと`no component class ...`で失敗するので、`ListComponentClasses`の`nameFilter`で探しましょう。

そのほか、次の点にも注意してください。

- device型の`@editable`参照は、サブオブジェクトの`savedActor`に書きます（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)の5）。
- experimental機能をオフにしたプロジェクトでは、該当するcomponentの`RemoveComponent`が`excluded by the project's class filter`で拒否されます。editor Pythonで除去して`ApplyPrefabEdits`し、配置先を保存してください（[ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md)）。
- 素のentityの型は`/EntityFramework/_Verse/VNI/Entity.entity`です（`BaseEntity`はclass filterで使えません）。
- 新しいタグのクラスをデバイスのInternalTagに指定するには、先にVerseへそのクラスを足してビルドしておきます（ビルド前は`not valid Class`になります）。

### 6. 書けない・読めないもの（追加。人に頼む一覧に載せる）

[McpCapabilityMatrix](McpCapabilityMatrix.md)に載っていないものや、結果が変わったものです。書けないものは、最初から人への依頼として台帳に載せておきましょう。

| 対象 | 状態 | 備考 |
|---|---|---|
| `description_component`の名前・説明（`message`型。内部名`__verse_0x…_DefaultText`） | × 読み書き不可（v43.00・v43.10・v43.12で同じ） | `SetComponentProperty`は`is not a valid object path`、`ObjectToolset.SetProperties`は`not marked for Blueprint or editor access`、Pythonの`get_editor_property`も`protected`です。**書き込みに失敗してもパッケージがdirtyになり**、BuildAllで保存ダイアログが出てMCPが止まります。`EditorLoadingAndSavingUtils.save_packages`で保存し直します（バイナリの並びとハッシュが変わるだけなので、チェックインに含めず戻しても構いません）。値は保存済み`.uasset`の文字列から読むしかなく、書くのはエディタの手作業です |
| Verseクラスの配列`@editable`の要素 | ×（v43.12時点） | クラス指定の要素を足すと`not valid VerseCode-...-id_reference`で拒否されます。配列は子entityのcomponentに持たせます（`[]entity`は書けます） |
| デバイス配列の要素 | ×（v43.12時点） | `is not valid <デバイス型>`になります |
| 配列の「要素を変えつつ数を減らす」書き込み | × | `ArrayRemove: elements changed alongside the size change`になります。いったん`[]`にしてから入れ直します |
| 既定のレアリティ（Commonなど）の参照 | ×（v43.12時点） | `refused by the project's asset reference policy`で拒否されます |
| Verse componentのtexture欄 | ×（v43.12時点） | 差し替えるときは、同じパス・同じ名前でアセットの中身だけを入れ替えます（ローカライズ版テクスチャも同じ形です） |
| シーケンサーのGameplay Eventキーの時刻・Cutの`Can Blend`・Niagara値トラックの「どの値か」 | × | PythonでもSequencerツールでも読み書きできません。時刻は`.uasset`の名前の表と、EventChannelの時間（800 tick = 1フレーム）から読みます |
| UMGボタンの`navigation`（パッドの移動先指定） | × | `ListProperties`に出ず、`GetProperties`も`could not be read`になります |
| アクタのVerse Tag Markup | ○（v43.10） | `VerseTagMarkup`が無い従来デバイスに、`ActorToolset.AddComponent`（`/Script/VerseTags.VerseTagMarkupComponent`）で付けて、`ObjectToolset.SetProperties`で空リスト → 全リストの順に書けました。v43.00では「クラスが解決できず付けられない」でした（版の違いか手順の違いかは切り分けていません） |
| entityの`tag_component`のタグ | ×（v43.12時点） | 受け手のcomponentが`OnBeginSimulation`で自分に`AddTag`する形にします |
| enumの変更 | ×（v43.12時点） | 派生componentによる継承で置き分けます |
| `Material`の「マスクだが不透明とみなしてよい」内部の印 | × 読み書き不可（推測） | PythonでOpaque → Maskedに変えても、`get_blend_mode`がOpaqueのままになった例があります。材質エディタでブレンドモードを変えて戻し、適用・保存すれば再計算される想定ですが、まだ確認していません |

### 7. アセットの取り込み・名前変更

`SoundWaveToolset.ImportFile` / `import_asset`（MCP）は、既存のアセットを上書きできません（`already exists`）。元を変えずに`_Loud`のような別名で取り込んで、参照を付け替えます。取り込んだあとは、長さとチャンネル数を確認してください。

一方、テクスチャの`TextureToolset.ImportFile`は同じ名前で置き換えられました。Pythonの`AssetImportTask`の`replace_existing`なら、参照を保ったまま置き換えられます。

`rename_assets`の一括改名では、**リダイレクタが付け替わらない参照が出る**ことがあります。レベルの仕掛け（外部アクタ）がリダイレクタの削除で付け替わらなかったときは、中身が新しい名前を指していたので、その外部アクタを保存してから、もう一度リダイレクタを削除して直せました。

名前の頭だけを機械的に置き換えると、`SE_`で始まる名前に`SE_`を足して`SE_SE_...`になるような重複が起きます。事前に確認してください。改名の前には、全ロックの一覧と、未保存パッケージの有無も見ておきましょう。

ちなみに、取り込みの前に`SoundWave`の`Volume`を上げても、聞こえ方は変わりませんでした（元が0 dBFS付近で、最終段のリミッターに当たります）。音量を上げたいときは、WAV自体をゲインとリミッターで加工して差し替えます。

### 8. 状況によるMCPの止まり方

エディタのオフスクリーン俯瞰撮影中に、シェーダーコンパイルでゲームスレッドが数分以上止まって、MCPが`Request timed out` / `Server unavailable`を返し続けたことがあります。ログのフレームが進むのを待てば復帰します。復帰したら、編集済みの内容を読み直してください。

「プレイできません」「検証失敗」「応答なし」のダイアログが出ている間も、MCPは不通です。ダイアログは人が閉じます（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)の安全則7）。

大量のprefab・アセット編集のあと、BuildAllが`*.assets.verse`（自動生成のダイジェスト）に3580エラーを大量に出して、ログに`Rollback failed`が出たことがあります。繰り返しても同じでしたが、エディタ操作を止めて**再起動**したら解消しました（作ったものは残っていました）。

同じエラーを3回再現したら、それ以上は繰り返さず、ログを見て再起動をお願いしましょう。フォルダ名とアセット名が同じ構成が引っかかった可能性もあるので、直らなければ名前変更を疑います（この原因はまだ確認していません）。

#### 接続や書き込みのつまずき

- マテリアルを再コンパイルするたびに、無関係なアニメBPの警告ログが混ざって、結果が返らないことがあります。1回ずつ呼んで、読み戻しで進み具合を確かめましょう。
- MCPに接続できないときは、エディタのログ（`Saved/Logs/`内の`VerseBuild: Error`行）から診断を取れば全件直せました。Verseの出力がJSON（entries配列）で返るときは、行のgrepではなくパースします。
- MCP接続が切れると、書き込み系の呼び出しだけが落ちることがあります。書いたあとは、部品の数や値を読み戻して突き合わせてください。
- シネマティックシーケンスデバイスに複製直後のシーケンスを設定すると、`'シーケンス' の許可値にない`で失敗しました（日本語表示のメッセージです）。`DeviceToolset.GetDeviceProperties`はレベル内パスを`ScriptDevice`として無効と返しましたが、`execute_python`（`toolset_registry`経由）に切り替えると書き込めました。
- そのデバイスを何台も置くときは、まず1台置いて`ListClassicDeviceOptions`で既存の値を読みます。残りの配置と設定は`execute_tool_script`で1回にまとめて読み戻すと速いです（`SetActorFolder`は引数が必須です）。

#### マテリアルをMCPで組むとき

`connect_expressions`が、出力名`""`で失敗することがあります（例: Subtract → ComponentMask）。出力名と入力名を確かめるか、別の構成で組み直してください。`Recompile`と`GetGraph`の引数名は`materialOrFunction`で、コンパイルの確認は`GetStatistics`で行います。

`CaptureAssetImage`のサムネイルは、本物のレンダとは限りません（テクスチャが素のまま出ました）。render targetに描いて書き出す場合、floatのrender targetはEXRになって読めないので、8bitにします。

Distance Field（`DistanceToNearestSurface`）を使う接触発光は、pixel instructionsが増えたかで反映を確かめられます。ただし、モバイルでは無効になります。

### 9. 読み取りの前提

記録や過去の確認に書いたデバイス設定値は、古くなっていることがあります。記録では「オフ」でも、実際のレベルではオンだった例がありました。デバイス設定は、いつもレベルからMCPで実際の値を読みましょう。

MCPのPythonでアセットのサムネイルを書き出すと、ウィジェットは空の灰色になりやすく、再描画も一部効きません。出力したら数枚を開いて中身を確かめて、無内容のものは削除してください。prefabとMetaSoundはサムネイルを出せません。

Verseが参照しているアセットを洗い出すときは、プロジェクトのVerseダイジェストのうちアセット一覧（`<Project>-Assets`の`*.digest.verse`）と、Verseの識別子を突き合わせます。コメントや文字列の中の名前は、参照ではありません。

### 10. v44.10のMCPの変更（v43の記録を読むときの補足）

v43の記録を読むときは、v44.10の次の変化も知っておくと安心です。

3の従来デバイス設定では、`ListClassicDeviceOptions`が`defaultValue`と`bIsDefault`を返します。数値は`currentValue`をそのまま`SetClassicDeviceOption`に渡せば通ります（往復できます）。

アセット参照は往復できません。`ObjectToolset.SetProperties`で入れたあとの`currentValue`を渡しても拒否されます。シネマティックシーケンスデバイスのSequenceとAudio Playerの自作SoundWaveは、v44.10でも`SetClassicDeviceOption`では拒否されます。

「`_Override`がfalseだと空」が今も起きるかはまだ確認していないので、読み戻しの突き合わせは続けてください（[04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md)）。

ローカライズの書き出しは、MCPの`ValkyrieLocalizationToolset.ExportLocalization`でできます（[03_UI_Presentation/UITextLocalization](../03_UI_Presentation/UITextLocalization.md)）。

ツールの一覧を見ると、次の移動と追加があります。上の節や古い手順の名前は読み替えてください。

- `ConsoleToolset.LogsToolset`は`Engine.LogSubsystem`へ移りました。`GetLogEntries {logCategory, pattern, maxEntries, maxCharsPerEntry}`でエディタのログを引けます。
- `WidgetAnimationToolset`は`WidgetBlueprintEditorSubsystem`へ移りました。
- 新しく`WidgetExecutor.WidgetExecutorSubsystem`（UIの操作とスクリーンショット）、`EditorAppToolset.ShowObject`、`LevelToolset.SaveCurrentLevel`があります。
- `ObjectToolset.SetProperties`に`bOverrideUnchangedValues`が付いています（効果は確認していません）。

全体の一覧は[McpCapabilityMatrix](McpCapabilityMatrix.md)の「v44.10の追加と移動」を見てください。

公式ドキュメント（v44.10のリリースノート）には、次の修正も書かれています。実機ではまだ確認していません。

- 仕掛けがコンポーネントに保存するユーザーオプションを、一覧・読み取り・設定できるようになりました。
- `ApplyInput`が、リリース時に発火するアクション（とそのキー）で、処理ティック数を1少なく報告していた点が直りました。
- Verse参照配列の要素への書き込みが拒否されたとき、編集可能なものの名前が出るようになりました（6の配列の行のエラー文は変わると考えられます）。
- エディタが前面でないとき、Slate Inspectorの`Click`などがtrueを返しつつ、CommonUIボタンにフォーカスを当てるだけだった点が直りました。
- 物理アセットエディタのスクリプティングAPIが、テーパーカプセル・凸包・レベルセットを返すようになりました。

## やりがちな失敗

`GetReferencers`が0件というだけで未使用と判断して、削除してしまうことです。`GetProperties`に読めない項目を混ぜたまま、全体の失敗を「その値は無い」と読むのも間違いです。

Pythonの`set_editor_property`でデバイスの値だけを書いて、`_Override`を確かめないのも避けましょう。死んだバインディングは、`RemoveEventBinding`を繰り返しても消えません。また、`description_component`の書き込みに失敗したまま放置してBuildAllを呼ぶと、保存ダイアログでMCPが止まります。

## 確認したこと
- 片側だけ確認（v43.00）: 1のアセットレジストリ系の読み取り。
- 確認済み（v43.10）: 3の、値と`<名>_Override`の両方が必要なこと。
- 片側だけ確認（v43.00〜v43.12）: 2と4〜9。エディタ・実機で観察した結果です。6の行ごとの版は表に書いています。
- 片側だけ確認（v44.10のエディタ / MCP）: 10の従来デバイス設定と、ツールの移動・追加。
- 要確認: 6の、ほかの版での確認待ちのもの。
- 未検証: 6の`Material`の再計算、8の3580エラーの原因、10の`_Override`まわりと`bOverrideUnchangedValues`の効果、v44.10のリリースノートの修正。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（早見表）、[McpEditableTypeMatrix](McpEditableTypeMatrix.md)、[McpWriteVerification](McpWriteVerification.md)
