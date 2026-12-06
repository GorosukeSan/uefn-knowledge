# MCP ツールの読み書きで誤解しやすい挙動（v43.00〜v43.12 の追加分）

> 要約: アセットレジストリ系ツールが 0 件を返す、`GetProperties` が 1 つの読めない項目で全体失敗する、従来デバイスの設定は「値」と「`<名>_Override`」の 2 本立て、死んだイベントバインディングは `RemoveEventBinding` で消えない、`abstract` にした component は外せない、などの癖と回避。[McpCapabilityMatrix](McpCapabilityMatrix.md) の表を補う。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとに印を付ける。エディタ・実機で観察した結果）

## 問題 / 背景
MCP の応答は「成功」でも、実際は見えていない・書けていない・副作用がある。呼び出しの成功と、読み戻した結果は別に確かめる（[McpWriteVerification](McpWriteVerification.md)）。

## 解決策

### 1. アセットレジストリ系の読み取りは v43.00 で当てにならない（片側だけ確認・v43.00）
- `AssetToolset.GetReferencers`: レベルに置いた配置物（`__ExternalActors__`）を参照元に数えない（多数置いたメッシュで 0 件。v42.40 では件数が出ていた）。Verse からの参照もレジストリに載らず、使用中のテクスチャも空。**0 件でも未使用とは限らない**。`.uasset` / `.umap` / `.verse` を名前で全文検索するか、UEFN Python の AssetRegistry で取る。
- `TextureToolset.GetSize`: 読み込まれている大きさ（未読み込みは 32×32）。アセットのタグ `Dimensions` を読む。重複候補はタグ `FileMD5`。
- `IsNaniteMesh`: Nanite 設定がオフのメッシュでも true。
- `FindAssets` の種類指定で SkeletalMesh は class filter で拒否される → 全アセットを出して `GetAssetClass` で選ぶ（千個規模でも短時間で済む）。
- `AssetRegistry.get_asset_by_object_path` が v43.00 で `SoftObjectPath` を受けなくなった → `EditorAssetLibrary.find_asset_data`（文字列）。
- v43.00 で使えるようになったもの: `StaticMeshToolset.GenerateLods` / `SetQualityLevelMinLod` / `GetQualityLevelMinLod`、`AssetToolset.ValidateAssets` / `Delete` / `ReloadAsset`、`InsightsToolset.MemorySnapshotToolset`、トリガー → デバイスの接続を作る `AddEventBinding`。

### 2. `ObjectToolset.GetProperties` の癖
- **読めないプロパティを 1 つでも頼むと、呼び出しごと失敗する**（`bAllowCullDistanceVolume`、ライトの `castDynamicShadows`、`visibilityBasedAnimTickOption` など）。落ちたら項目を 1 つずつに分けて読み、読めるものだけに絞る。
- **パスは参照をまたげない**（`paths do not cross object references`）。`behavior.GuaranteedDropItems` や `BodySetup.DefaultInstance.CollisionProfileName` は 1 回では読めない。いったん参照（`["BodySetup"]` など）を取り、返ったオブジェクトを `instance` にして読む（例: `<Asset>:BodySetup_0` に `DefaultInstance.CollisionProfileName`）。それでも辿れない入れ子はエディタ内 Python で辿る。
- コンポーネント配下のサブオブジェクトを refPath に使うと `not valid Object/BaseComponent` になることがある。

### 3. 従来デバイスの設定は「値」と「`<名>_Override`」の 2 本立て（確認済み（v43.10））
- 厳密には、値とは別の bool `<名>_Override` が true のときだけ値が使われる。Python の `set_editor_property` で値だけ書いても反映されない（値だけ入って Override が false の跡が残る）。`DeviceToolset.SetClassicDeviceOption` は両方を扱う。
- `ListClassicDeviceOptions` は Override が false だと値が入っていても**空**で返す。保存データ（T3D）と MCP の 2 経路を突き合わせるとずれが見つかる。読み戻しは `ListClassicDeviceOptions`（`GetProperties` で `bAllowItemDrop_Override` を直接読むと失敗する）。
- **設定を書くと、ほかの欄が副作用で変わることがある**。重力を変えるゾーン系デバイスの開始時設定を書いたら、別の欄の値が桁違いに変わった。書く前に全欄を控え、書いた直後と保存後に全欄を比べ、意図しない変更を戻す。欄名はリストで確かめてから渡す（誤った名前では読み取りも失敗する）。
- 設定の変更が他の設定に依存しているデバイスは、依存元のオプションを先に変えないと変更できない。
- 既定の値と比べてから「問題」と断定する（既定値を「使われていない値」と誤読した例がある）。

### 4. 死んだイベントバインディングは `RemoveEventBinding` で消えない
- 送り元デバイスが存在しない（削除済み）、またはイベント名が `None` のバインディングは `RemoveEventBinding` で削除できなかった。
- バインディングは送り先アクタの `CachedGameplayEventBindings` に保存され、メモリ上は送り先の関数プロパティ（例: `trigger`）の `EventSubscriptions` として見える。**消すものだけが入っていることを確認してから**、そのプロパティを空にして外し、全デバイスを再列挙して 0 本を確かめる。

### 5. component の配置まわり
- **`abstract` にした component は MCP で entity から外せない**（`The component class ... is abstract`）。基底を `<abstract>` にして派生に分ける設計へ変えるときは、配置を先に直す（entity を作り直して参照を書き直し、読み戻す。umap が汚れないか確認）。配置する前に設計を決めておくほうが安い。
- 配置時の component クラス名は `/<プロジェクト>/_Verse.VerseCode-<Module>-<class名>` の形。短い名前では `no component class ...` で失敗する（`ListComponentClasses` の `nameFilter` で探す）。
- device 型の `@editable` 参照はサブオブジェクトの `savedActor` に書く（[McpEditableTypeMatrix](McpEditableTypeMatrix.md) の 5）。
- experimental 機能をオフにしたプロジェクトでは、該当する component の `RemoveComponent` が `excluded by the project's class filter` で拒否される。editor Python で除去して `ApplyPrefabEdits` し、配置先を保存する（[ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md)）。
- 素の entity の型は `/EntityFramework/_Verse/VNI/Entity.entity`（`BaseEntity` は class filter で不可）。
- 新しいタグのクラスをデバイスの InternalTag に指定するには、先に Verse にそのクラスを足してビルドしておく（前は `not valid Class`）。

### 6. 書けない・読めないもの（追加。人に頼む一覧に載せる）
[McpCapabilityMatrix](McpCapabilityMatrix.md) に無い、または結果が変わったもの（`要確認` は他版での確認待ち）。
| 対象 | 状態 | 備考 |
|---|---|---|
| `description_component` の名前・説明（`message` 型。内部名 `__verse_0x…_DefaultText`） | × 読めず書けない（v43.00・v43.10・v43.12 で同じ） | `SetComponentProperty` は `is not a valid object path`、`ObjectToolset.SetProperties` は `not marked for Blueprint or editor access`、Python の `get_editor_property` も `protected`。**失敗した書き込みでもパッケージが dirty になり**、BuildAll で保存ダイアログが出て MCP が止まる。`EditorLoadingAndSavingUtils.save_packages` で保存し直す（バイナリ並びとハッシュだけ変わるので、チェックインには含めず戻してもよい）。値は保存済み `.uasset` の文字列から読むしかない。書くのはエディタの手作業 |
| Verse クラスの配列 `@editable` の要素 | × （v43.12 時点） | クラス指定の要素を足すと `not valid VerseCode-...-id_reference` で拒否。配列を子 entity の component に持たせる（`[]entity` は書ける） |
| デバイス配列の要素 | × （v43.12 時点） | `is not valid <デバイス型>` |
| 配列の「要素を変えつつ数を減らす」書き込み | × | `ArrayRemove: elements changed alongside the size change`。いったん `[]` にしてから入れ直す |
| 既定のレアリティ（Common など）の参照 | × （v43.12 時点） | `refused by the project's asset reference policy` |
| Verse component の texture 欄 | × （v43.12 時点） | 差し替えたいときは同じパス・同じ名前でアセットの中身だけを入れ替える（ローカライズ版テクスチャの差し替えもこの形） |
| シーケンサーの Gameplay Event キーの時刻・Cut の `Can Blend`・Niagara 値トラックの「どの値か」 | × | Python・Sequencer ツールのどちらからも読み書きできない。時刻は `.uasset` の名前の表と EventChannel の時間（800 tick = 1 フレーム）から読む。最初から人への依頼として台帳に載せる |
| UMG ボタンの `navigation`（パッドの移動先指定） | × | `ListProperties` に出ず `GetProperties` も `could not be read` |
| アクタの Verse Tag Markup | ○（v43.10） | `VerseTagMarkup` が無い従来デバイスに `ActorToolset.AddComponent`（`/Script/VerseTags.VerseTagMarkupComponent`）で付け、`ObjectToolset.SetProperties` で空リスト → 全リストの順に書けた（複数回の試行で再現）。v43.00 では「クラスが解決できず付けられない」だった（版の違いか手順の違いかは切り分けていない） |
| entity の `tag_component` のタグ | × （v43.12 時点） | component が `OnBeginSimulation` で自分に `AddTag` する形に逃がす（受け手の component が自己登録する） |
| enum の変更 | × （v43.12 時点） | 継承（派生 component）で置き分ける |
| `Material` の「マスクだが不透明とみなしてよい」内部の印 | × 読み書きできない（推測） | Python で Opaque → Masked に変えても `get_blend_mode` が Opaque のままになる事例。未検証: 材質エディタでブレンドモードを変えて戻し、適用・保存すれば再計算される想定 |

### 7. アセットの取り込み・名前変更
- `SoundWaveToolset.ImportFile` / `import_asset`（MCP）は既存アセットを上書きできない（`already exists`）。元のアセットを変えずに `_Loud` など別名で取り込み、参照を付け替える。取り込み後に長さとチャンネル数を確認する。テクスチャの取り込み（`TextureToolset.ImportFile`）は同名で置き換えられた。Python の `AssetImportTask` の `replace_existing` なら参照を保って置き換えられた。
- `rename_assets`（一括改名）は、**リダイレクタが付け替わらない参照が出る**ことがある。レベルの仕掛け（外部アクタ）がリダイレクタ削除で付け替わらなかった例では、中身は新名を指していたので、その外部アクタを保存してからもう一度リダイレクタを削除して解決した。頭だけ機械置換すると名前が重複する（すでに `SE_` で始まる名前に `SE_` を足すと `SE_SE_...` になる）ので事前に確認する。改名の前に、全ロック一覧と未保存パッケージの有無を確認する。
- 取り込みの前に `SoundWave` の `Volume` を上げても聞こえ方は変わらなかった（元が 0 dBFS 付近で最終段のリミッターに当たる）。音量は WAV 自体をゲイン + リミッターで加工して差し替える。

### 8. 状況による MCP の止まり方
- エディタのオフスクリーン俯瞰撮影中にシェーダーコンパイルでゲームスレッドが長時間（数分以上）止まり、MCP が `Request timed out` / `Server unavailable` を返し続けた。ログのフレームが進むのを待つと復帰する。復帰後は編集済みの内容を読み直す。
- 「プレイできません」「検証失敗」「応答なし」のダイアログが出ている間は MCP は不通（ダイアログは人が閉じる。[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) の安全則 7）。
- 大量の prefab・アセット編集の後で BuildAll が `*.assets.verse`（自動生成のダイジェスト）に 3580 エラーを大量に出し、ログに `Rollback failed` が出た。繰り返しても同じだったため、エディタ操作を止めて**再起動**で解消した（作ったものは残っていた）。同じエラーを 3 回再現したら繰り返さず、ログを見て再起動を依頼する。フォルダ名とアセット名が同じ構成が引っかかっていた可能性（未検証。直らなければ名前変更を疑う）。
- マテリアルの再コンパイルのたびに、無関係なアニメ BP の警告ログが混入して結果が返らないことがある。1 回ずつ呼び、読み戻しで進捗を確かめる。
- MCP が接続できないとき、エディタのログ（`Saved/Logs/` 内の `VerseBuild: Error` 行）から診断を取って全件直せた。Verse の出力が JSON（entries 配列）で返るときは行 grep でなくパースする。
- MCP 接続が切れると、書き込み系の呼び出しだけ落ちることがある。書いた後は部品の数・値を読み戻して突き合わせる。
- マテリアルを MCP で組むとき: `connect_expressions` が出力名 `""` で失敗する（例: Subtract → ComponentMask）ことがある。出力名・入力名を確かめるか、別の構成で組み直す。`Recompile` と `GetGraph` の引数名は `materialOrFunction`。コンパイルの確認は `GetStatistics`。`CaptureAssetImage` のサムネイルは本物のレンダとは限らない（テクスチャが素のまま出た）。render target に描いて書き出す場合、float の render target は EXR になり読めないので 8bit にする。Distance Field（`DistanceToNearestSurface`）を使う接触発光は、pixel instructions の増加で反映を確かめられ、モバイルでは無効になる。
- 複製直後のシーケンスをシネマティックシーケンスデバイスに設定すると `'シーケンス' の許可値にない` で失敗し（メッセージは表示言語で変わる。これは日本語表示のもの）、`DeviceToolset.GetDeviceProperties` はレベル内パスが `ScriptDevice` として無効と返した。`execute_python`（`toolset_registry` 経由）に切り替えて書き込めた。1 台置いて `ListClassicDeviceOptions` で既存の値を読み、残りの配置・設定は `execute_tool_script` で 1 回にまとめて読み戻すと速い（`SetActorFolder` は引数必須）。

### 9. 読み取りの前提
- 記録や過去の確認に書かれたデバイス設定値は古いことがある。「記録ではオフ」でも実際のレベルではオンだった例がある。デバイス設定は常にレベルから MCP で実値を読む。
- MCP の Python でアセットのサムネイルを書き出すと、ウィジェットは空の灰色になりやすく、再描画も効かない（一部）。出力後に数枚を開いて中身を確かめ、無内容は削除する。prefab・MetaSound はサムネ不可。
- Verse が参照するアセットの洗い出しは、プロジェクトの Verse ダイジェストのうちアセット一覧（`<Project>-Assets` の `*.digest.verse`）と Verse の識別子の突き合わせ。コメント・文字列内の名前は参照ではない。

## アンチパターン
- `GetReferencers` が 0 件だったことだけで未使用と判断して削除する。
- `GetProperties` に読めない項目を混ぜたまま、全体が失敗したことを「その値は無い」と読む。
- Python の `set_editor_property` でデバイスの値だけ書き、`_Override` を確かめない。
- 死んだバインディングを `RemoveEventBinding` で消えるまで繰り返す。
- 失敗した `description_component` の書き込みを放置して BuildAll を呼ぶ（保存ダイアログで MCP が止まる）。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（早見表）、[McpEditableTypeMatrix](McpEditableTypeMatrix.md)、[McpWriteVerification](McpWriteVerification.md)
