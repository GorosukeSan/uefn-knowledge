# セッション開始・保存時の検証エラーとアセット破損

> 要約: ビルドは通るのにセッションが始まらない、保存したらVerse componentが消えた。そんなときのエラーの種類と直し方をまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認。v44.10 で見たのは 1.1・1.2 節と、ログの取り方の名前だけで、ほかは v43 系まで

## ここでつまずきやすい

CompileWidgetBlueprintがtrueでBuildAllの診断が0件でも、保存時やセッション開始時の検証で落ちることがあります。ログには`FlowStep_RunLocalValidation(): 検証に失敗しました`と出ます。

検証は、メインレベルから参照されていないテスト用レベルも対象です。そして、禁止クラスや禁止参照は、置いた時点では何も言われません。MCPの配置APIは、禁止クラスでも置けてしまいます。

### 1. エラーの種類と直し方

| バリデータ / 症状 | 原因の例 | 直し方 |
|---|---|---|
| `ValkyrieValidator_Properties`（不正なプロパティのオーバーライド） | ActionWidgetの`DesignTimeKey` / `InputActions`、UniformGridPanelの`MinDesiredSlotWidth/Height`、ボタンの高さ上書き、StaticMesh BodySetupの`WalkableSlopeOverride`、ScrollBoxの`AllowOverscroll` = False（既定True） | `reset_properties`等で既定値に戻します。大きさはSizeBox・padding・Canvasスロットで出します（paddingは検証に掛かりません） |
| `AssetValidator_AssetReferenceRestrictions` / `FortValidator_FortExposedAssets`（Disallowed reference） | UI入力アクション（決定・戻る）、`GenericInputActionDataTable`、`/Script/Engine.TargetPoint` | 参照を外します。目印アクタは素の`Actor`に置き換えます。パッドのBで閉じるUIは作れないので、Esc / ビューボタンを使います |
| 同上（テスト用レベル） | 未使用のテスト用レベルのアクタが、削除・移動済みアセットをハード参照しています | アクタを再保存すると参照がnullになって解消します（メッシュ等の参照も外れます）。不要なテストレベルは消します |
| 同上（消したデバイスをVerseデバイスが参照） | Verseデバイスの`@editable`に入れていたデバイスをレベルから消し、消えたアクタをハード参照したままです | Verseデバイスのアクターを`modify()`してパッケージを保存し直し、レベルも保存します。参照は空になります |
| ウィジェット置換後の残骸 | 置き換え前のクラス固有プロパティ（効果音等）が残っています | 置換後に既定値へリセットし、保存後の検証まで確認します |
| `cook_failure`（Failed import for entity） | 削除したentityを他のパッケージが参照したままです | 参照を外して保存し直します。`.uasset`に削除済みの名前が残っていないかgrepします |
| `invalid class export ... BlueprintGeneratedClass` | `EP_*`（Fort Exposed Asset）prefabを汎用AssetToolsで複製・移動しました | EP prefabは汎用ツールで複製しません。3D UMGはWidget BPから生成される`*_entity`クラスを直接使います |
| 「実験的機能です。削除してから公開してください」 | Scene Graphカメラ等のexperimental機能です | カメラデバイスへ置き換えます（[CameraDevicesForPublishing](CameraDevicesForPublishing.md)） |

保存したら、出力ログの`LogValkyrieValidation: Error`を確認します。問題の参照文字列が`.uasset`に残っていないかも、grepしておきましょう。

PushChangesが「検証に失敗しました」で止まったら、エディタのログを`UEFNValidation: Error`で探してみましょう。場所は`<UEFN の Saved>/Logs/UnrealEditorFortnite.log`です。どのウィジェットのどのプロパティかが、すぐ分かります。

  ```bash
  tail -n 3000 "$LOG" | grep -a "UEFNValidation: Error\|failed to update\|UploadEnd" | tail -5
  ```

セッションのクックの失敗（cook_failure）は、`LogsToolset.GetLogEntries`を使います（v44.10では`Engine.LogSubsystem.GetLogEntries`）。`LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error|Session -> Fail`で絞ると見つかります。成功は"Successfully activated content on all platforms"です。エディタのBuildAllは通るのにクックだけ3506になる例は、[03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)の10にあります。

MapCheckの「ワールドが空間ロードされたアクタを参照」やLOD不足の警告は、公開を止めません。ただし、チェックイン時のWorld Partition検証（データレイヤー外参照・空間ロード参照）は別物で、チェックインが止まります（[WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md)）。

### 1.1配置した設定の「未設定」と「空の参照」

| 状態 | エディタの見え方 | 起きること | 直し方 |
|---|---|---|---|
| 必須の`@editable`（既定値なし）に値が入っていない | 数値は0に見えます（MCPの読み取りも0） | 検証で「未初期化のプロパティ」と出て、セッションが始まりません。BuildAllは通ります | 0でよいときも一度入力します。0から0への書き込みは保存データに残らなかったので、別の値を入れてから0に戻します |
| 型の参照（`castable_concrete_subtype`など）が指すクラスを消した | 空になります。検証もビルドも通ります | ゲーム中にその型を作ったところで`Attempted to instantiate a null class`になり、島のVerseがすべて止まります | 値を入れ直すか、部品を外します。クラスを消す前に、使っている配置を調べます |
| ゲームが動いている間に、必須の欄を持つcomponentをエディタで足した | 足せます | 値を入れる前の空の状態が動いているゲームに伝わり、`Attempt to read a NULL value`でVerseが止まります（1回観測） | 足す前にゲームを止めます（MCPなら`StopGame`） |

前の2つは、`.uasset`を読めば分かります。未設定の欄は保存データに欄の名前ごと無く、空の参照は名前があって中身が0です。保存の後に機械で点検できます。

### 1.2「リビジョンコントロールに保存する必要があります」で始まらない

未保存の物は無いのに、開始もプッシュも`Save Packages To Revision Control`で止まることがあります。ログには`SourceControl: Error: Failed to stage path …/Saved/Canvas/Lore/…, path is a nested repository`と出ます。

原因は、`.loreignore`に`Saved`の除外が無いことです。古い`.urcignore`だけがあるプロジェクトに、数行だけの`.loreignore`を足すと、`.urcignore`の除外が丸ごと使われなくなります。直すときは、`.urcignore`の中身を`.loreignore`に写してから、足したい行を最後に書いてあげてください。

### 2. Verseクラスが読めない状態で保存しない

ビルドが通らない状態でレベルを保存すると、entityのVerse componentが全部外れた版が保存されます。同期直後の再ビルド前、マージ競合、他人がロック中のパッケージを含むBuildAllなどが当てはまります。保存の後は、`.uasset`にcomponent名の文字列が残っているか確認してください。

共有プロジェクトでは、チェックアウトに失敗したままローカル保存しないでください。競合の解決で、片方のentityやcomponentが消えます。

詳しくは[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)の1と4にあります。復旧手順やデータの復元、並行作業の対処もそちらを見てください。データの復元は未検証で、v43以降で変わった可能性があります。

### 3. ローカライズ版がある画像を差し替えるとき

元のアセットを削除すると、`L10N/<言語>/`の同じパスのローカライズ版も削除されます。差し替えるときは同じアセットへの再インポート（上書き）にして、ローカライズ側が残っているか確認します。

### 4. アセット変更はVerseだけのPushでは反映されない

アセットを作ったり変えたりしたら、アセット込みのPush Changesが必要です。ログに`Validating asset` / `Cooking`が出ていれば大丈夫です（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)の3と同じです）。

### 5. Verseのビルドは通ったのにセッションが始まらない

BuildAllが0件でも、起動できるとは限りません。開始時の検証では、次のようなものが落ちました。

- entityを消した後、別のentityに詳細パネルに出ない古い参照が残って保存されていました。エラー文が示す参照元を開き直して保存すると消えました。
- 同期で入った他の人のアセット（マテリアルの`CollectionParameter has invalid parameter None`）です。他の人のアセットは直さず、担当に伝えて同期で直してもらいます。
- チェックイン済みの最新版で壊れていた、LODが0個のスタティックメッシュです。旧リビジョンを取り出して、ローカルで差し替えました（[05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)の14）。

アセット側の変更がVerseのビルドエラーになることもあります。例えば、Niagaraのユーザーパラメータを消すと、生成クラスのフィールドが消えます。

クックのエラーの原因が分からないときは、Verseデバイスの`@editable`の参照を一通り見ます。入れてあった参照の一部が空になっていた例が報告されています（未検証）。

それと、検証に失敗するとエディタがダイアログで止まり、MCPは「unavailable」になります。ダイアログを閉じるのは人の役目です（[05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)の安全則7）。

### 6. 別のユーザーのチェックインで、Verseのcomponentが全部消えたentityが届く

起動時に多数のcomponentが「〇〇のcomponentが見つかりません」を出したら、これを疑います。ストアの機能が商品を引けない、アイコンが空、報酬・入力・プレイヤー管理が動かない、といった形です。

別のユーザーのチェックイン（Contentのentityが1つだけ変わったもの）で入ることがあります。同期直後のビルドや、検証警告のダイアログで「続行」した後の自動バックアップでも入ります。

見分けるには、リビジョンごとに比べます。`.uasset`のバイト数が約半分になり、`VerseCode-`を含む文字列の出現数が0になります。印字できる文字列の差が「消えた文字列だけで、増えた文字列が無い」のも目印です。これは意図した変更ではありません。子のentityは残っていて、componentと参照だけが違います。

エディタは古い版をメモリに持ったまま動き続けますが、アップロードはディスクの版（アップロード用の一時フォルダ）を使います。そのため、エディタのセッションでは動くのに、プライベートバージョンだけ動かない、という症状になります。

原因は、Verseクラスを読めない状態でそのentityを保存したことだと推定していて、未検証です。コンパイル失敗の直後や、Verseを含むリビジョンを開いたまま取得した直後が当てはまります。裏で回した別のセッションは、履歴で切り分けた結果、原因ではありませんでした。

復旧するときは、壊れる前のリビジョンの`.uasset`を取り出し、UEFNを閉じた状態で差し替えます。開いたままだと失敗します（[05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)）。壊れた版は控えを取っておきましょう。`--output`に作業フォルダ内のパスを渡すと拒否されるので、一度フォルダの外へ書いてからコピーします。復旧した後は、MCPでcomponent数が戻ったことを確かめてください。

予防としては、同期でコードが変わった直後に、トップレベルのentityのVerse component数をMCPで数えます。チェックイン前には、主要なentityのcomponent数を読む検査（`FindEntities`の後に`GetComponents`）を回します。Verseを含むリビジョンを開いたまま取得した直後は、保存しないでください。

### 7. Verseの作り直し後の未保存と、`BuildAll`の保存ダイアログでMCPが止まる

これは運用上の対処で、未検証です。Verseを作り直すと、ロック中のentityの部品が、古いクラスの警告とともに未保存になることがあります。警告は「今は存在しない古いクラスのインスタンス」というものです。

未保存のままBuildAllを呼ぶと、保存ダイアログでMCPが止まります。呼ぶ前に未保存の一覧が空なのを確かめて、止まったらUEFNを保存せずに再起動します（起動時のコンパイルが未保存を自動保存する運用です）。ログに「Rollback failed」が出た場合は、BuildAllを重ねずに再起動してください。

大量のprefabやアセットをMCPで編集した後に、BuildAllが壊れたこともあります。自動生成のアセットのダイジェストで、3580エラーが約2万件出ました。同じエラーを3回再現したら繰り返さず、ログを見て再起動します。このときは再起動で解消しました。

## やってしまいがちなこと

「BuildAllが0件」で公開できると判断する、使っていないテストレベルを放置する、ビルドエラーのまま保存する。どれも上で紹介したトラブルにつながります。

## 確認したこと
- 確認済み（v44.10エディタ・実機）: 1.1の「未設定」と「空の参照」。
- 片側だけ確認（v44.10エディタ）: 1.2の始まらない症状と直し方。
- 片側だけ確認（v43.10エディタ）: ScrollBoxのAllowOverscroll、検証ログの探し方、5のセッションが始まらない例。
- 片側だけ確認（v44.00エディタ・セッション開始）: 消したデバイスを参照している場合の直し方。
- 片側だけ確認（v43.10実機）: クックの失敗のログの絞り方、7の3580エラーの解消。
- 片側だけ確認（v43.10〜v43.12実機）: 6のcomponentが消える症状。消える理由は推定です。
- 未検証: 2のデータの復元、5の参照が空になる報告、6の原因、7の運用の対処。

## 関連
- [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md)
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
