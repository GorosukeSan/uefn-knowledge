# セッション開始・保存時の検証エラーとアセット破損

> 要約: コンパイルや BuildAll では出ず、保存時・セッション開始時の検証（Validation / Cook）で初めて落ちるエラーの種類と直し方、レベル保存で Verse component が消える問題の防ぎ方。「ビルドは通るのにセッションが始まらない」ときに読む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- `CompileWidgetBlueprint` が true、BuildAll の診断 0 件でも、保存時/セッション開始時の検証（`FlowStep_RunLocalValidation(): 検証に失敗しました`）で落ちる。
- 検証はメインレベルから参照されていない**テスト用レベルも対象**。
- 禁止クラス・禁止参照は置いた時点では何も言われない（MCP の配置 API は禁止クラスでも置けてしまう）。

## 解決策

### 1. エラーの種類と直し方
| バリデータ / 症状 | 原因の例 | 直し方 |
|---|---|---|
| `ValkyrieValidator_Properties`（不正なプロパティのオーバーライド） | ActionWidget の `DesignTimeKey` / `InputActions`、UniformGridPanel の `MinDesiredSlotWidth/Height`、ボタンの高さ上書き、StaticMesh BodySetup の `WalkableSlopeOverride`、ScrollBox の `AllowOverscroll` = False（既定 True。片側だけ確認（v43.10 エディタ）） | `reset_properties` 等で既定値に戻す。大きさは SizeBox・padding・Canvas スロットで出す（padding は検証に掛からない） |
| `AssetValidator_AssetReferenceRestrictions` / `FortValidator_FortExposedAssets`（Disallowed reference） | UI 入力アクション（決定・戻る）、`GenericInputActionDataTable`、`/Script/Engine.TargetPoint` | 参照を外す。目印アクタは素の `Actor` に置き換える。パッドの B で閉じる UI は作れない（Esc / ビューボタンを使う） |
| 同上（テスト用レベル） | 未使用のテスト用レベルのアクタが、削除・移動済みアセットをハード参照 | アクタを再保存すると参照が null になり解消（メッシュ等の参照も外れる）。不要なテストレベルは消す |
| 同上（消したデバイスを Verse デバイスが参照） | Verse デバイスの `@editable` に入れていたデバイスをレベルから消した。Verse デバイスのパッケージが消えたアクタをハード参照したまま | Verse デバイスのアクターを `modify()` してパッケージを保存し直し、レベルも保存する。参照は空になる（片側だけ確認（v44.00 エディタ・セッション開始）） |
| ウィジェット置換後の残骸 | 置き換え前のクラス固有プロパティ（効果音等）が残る | 置換後に既定値へリセットし、保存後検証まで確認 |
| `cook_failure`（Failed import for entity） | 削除した entity を他パッケージが参照したまま | 参照を外して保存し直す。`.uasset` に削除済み名が残っていないか grep |
| `invalid class export ... BlueprintGeneratedClass` | `EP_*`（Fort Exposed Asset）prefab を汎用 AssetTools で複製・移動 | EP prefab を汎用ツールで複製しない。3D UMG は Widget BP から生成される `*_entity` クラスを直接使う |
| 「実験的機能です。削除してから公開してください」 | Scene Graph カメラ等の experimental 機能 | カメラデバイスへ置き換える（→ [CameraDevicesForPublishing](CameraDevicesForPublishing.md)） |
- 保存後に出力ログの `LogValkyrieValidation: Error` を確認し、`.uasset` に問題の参照文字列が残っていないか grep する運用にする。
- PushChanges が「検証に失敗しました」で止まったら、エディタのログ（`<UEFN の Saved>/Logs/UnrealEditorFortnite.log`）を `UEFNValidation: Error` で探すと、どのウィジェットのどのプロパティかがすぐ分かる（片側だけ確認（v43.10 エディタ））。
  ```bash
  tail -n 3000 "$LOG" | grep -a "UEFNValidation: Error\|failed to update\|UploadEnd" | tail -5
  ```
- セッションのクックの失敗（cook_failure）は `LogsToolset.GetLogEntries` を `LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error|Session -> Fail` で絞ると見つかる。成功は "Successfully activated content on all platforms"（片側だけ確認（v43.10 実機））。エディタの BuildAll は通るのにクックだけ 3506 になる例は [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md) の 10。
- MapCheck の「ワールドが空間ロードされたアクタを参照」や LOD 不足の警告は公開を止めない。ただしチェックイン時の World Partition 検証（データレイヤー外参照・空間ロード参照）はチェックインを止める別物 → [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md)。

### 2. Verse クラスが読めない状態で保存しない（要点。詳細は [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md) の 1・4）
- ビルドが通らない状態（同期直後の再ビルド前、マージ競合、他人がロック中のパッケージを含む BuildAll）でレベルを保存すると、entity の Verse component が全部外れた版が保存される。保存後は `.uasset` に component 名の文字列が残っているか確認する。
- 共有プロジェクトでは、チェックアウト失敗のままローカル保存しない（競合解決で片方の entity / component が消える）。
- 復旧手順・データ復元（未検証（v43 以降で変わった可能性））・並行作業の対処は上のページを見る。

### 3. ローカライズ版がある画像を差し替えるとき
- 元アセットを削除すると `L10N/<言語>/` の同じパスのローカライズ版も削除される。差し替えは同じアセットへの再インポート（上書き）で行い、ローカライズ側が残っているか確認する。

### 4. アセット変更は Verse だけの Push では反映されない
- アセットを作成・変更したら、ログに `Validating asset` / `Cooking` が出るアセット込みの Push Changes が必要（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md) の 3 と同じ）。

### 5. Verse のビルドは通ったのにセッションが始まらない（片側だけ確認（v43.10 エディタ））
- BuildAll 0 件でも起動は保証されない。開始時の検証で次のものが落ちた:
  - entity を消した後、別の entity に**詳細パネルに出ない古い参照**が残って保存されていた。エラー文が示す参照元を開き直して保存すると消えた。
  - 同期で入った他の人のアセット（マテリアルの `CollectionParameter has invalid parameter None`）。他の人のアセットは直さず、担当に伝えて同期で直してもらう。
  - チェックイン済みの最新版が壊れていたスタティックメッシュ（LOD が 0 個）。旧リビジョンを取り出してローカルで差し替えた（[05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md) の 14）。
- アセット側の変更が Verse のビルドエラーになることもある（Niagara のユーザーパラメータを消すと、生成クラスのフィールドが消える）。
- 検証に失敗するとエディタがダイアログで止まり、MCP は「unavailable」になる。閉じるのは人（[05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md) の安全則 7）。

### 6. 別のユーザーのチェックインで、Verse の component が全部消えた entity が届く（片側だけ確認（v43.10〜v43.12 実機）。消える理由は推定）
- 症状: 起動時に多数の component が「〇〇の component が見つかりません」を出す、ストアの機能が商品を引けない・アイコンが空、報酬・入力・プレイヤー管理が動かない。別のユーザーのチェックイン（Content の entity が 1 つだけ変わったもの）や、同期の直後のビルド、検証警告のダイアログで「続行」した後の自動バックアップで入ることがある。
- **見分け方**（リビジョンごとに比べる）: `.uasset` のバイト数が約半分になる、`VerseCode-` を含む文字列の出現数が 0 になる、印字できる文字列の差が「消えた文字列だけで、増えた文字列が無い」。意図した変更ではない。子の entity は残っていて、component と参照だけが違う。
- **エディタは古い版をメモリに保持して動き続け、アップロードはディスクの版（アップロード用の一時フォルダ）を使う**。エディタのセッションでは動くのに、プライベートバージョンだけ動かない、という症状になる。
- 推定される原因: Verse クラスを読めない状態（コンパイル失敗の直後、Verse を含むリビジョンを開いたまま取得した直後）で、その entity を保存した。裏で回した別のセッションは原因ではなかった（履歴で切り分けた）。未検証。
- 復旧: 壊れる前のリビジョンの `.uasset` を取り出し、UEFN を閉じた状態で差し替える（開いたままだと失敗する。復旧手順 → [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)）。壊れた版は控えを取る。`--output` に作業フォルダ内のパスを渡すと拒否されるので、一度フォルダ外へ書いてからコピーする。復旧後に MCP で component 数が戻ったことを確かめる。
- 予防: 同期でコードが変わった直後は、トップレベルの entity の Verse component 数を MCP で数えて抜けを確認する。チェックイン前に主要な entity の component 数を読む検査（`FindEntities` → `GetComponents`）を回す。Verse を含むリビジョンを開いたまま取得した直後は保存しない。

### 7. Verse の作り直し後の未保存と、`BuildAll` の保存ダイアログで MCP が止まる（未検証: 運用上の対処）
- Verse を作り直した後、ロック中の entity の保存済み部品が「今は存在しない古いクラスのインスタンス」の警告とともに未保存になることがある。未保存のまま `BuildAll` を呼ぶと保存ダイアログで MCP が止まる。`BuildAll` の前に未保存の一覧が空なのを確かめ、止まったら UEFN を保存せず再起動する（起動時のコンパイルが未保存を自動保存する運用）。ログに「Rollback failed」が出たら `BuildAll` を重ねず再起動する。
- 大量の prefab・アセットを MCP で編集した後に、自動生成のアセットのダイジェストで 3580 エラーが多数（約 2 万件）出て `BuildAll` が壊れたことがある。同じエラーを 3 回再現したら繰り返さず、ログを見て再起動する。再起動で解消した（片側だけ確認（v43.10 実機））。

## アンチパターン
- 「BuildAll 0 件」で公開可能と判断する。
- 使っていないテストレベルを放置する。
- ビルドエラーのまま保存する。

## 関連
- [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md)
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
