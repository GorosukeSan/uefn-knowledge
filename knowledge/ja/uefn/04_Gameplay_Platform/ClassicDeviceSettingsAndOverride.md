# クラシックデバイス・クラスデザイナーの設定（値と _Override、書き込みの副作用）

> 要約: クラスデザイナーなど従来デバイスの設定が「書いたのに効かない」「読んだら空」「書いたら別の欄が変わった」ときの原因と、読み戻し・退避の手順。設定を MCP や Python で書く前後と、既定でオンのデバイス設定を疑うときに使う。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認が中心。片側だけ確認は 1 の保存データと MCP の 2 経路のみ。節ごとに印を付けた

## 問題 / 背景
- 従来デバイスの設定欄の多くは、値そのものと別の bool（`<名前>_Override`）の 2 本立てで、`_Override` が false のままだと値を書いても既定のまま動く。
- Python の `set_editor_property` で値だけを書くと `_Override` が付かず、見た目は設定済みなのに効かない跡が残る。
- デバイスの設定を書くツールは、欄によって「許可値が空」で拒否したり、書いた欄以外を連動して変えたりする。
- 「デバイスの既定がオン」の設定は、レベルに置いただけで意図しない相手にも作用する。
- ツールの名前は版で変わる（v44.00 で `DeviceToolset` は `CreativeDeviceTools.CreativeDeviceSubsystem` などに入れ替わった。[ApiVersionMigration](ApiVersionMigration.md)）。このページの手順は v43.x の名前で書いてある。

## 解決策

### 1. 書き込みは専用の経路で行い、`_Override` ごと立てる
- 値を書くときは `DeviceToolset.SetClassicDeviceOption` を使う（ツールの説明にも「`_Override` を立てて書く」とある）。`set_editor_property` で値だけを書くと反映されない。確認済み（v43.00。保存データと MCP の 2 経路）。
- 「値だけ入っていて `_Override` が false」の状態は、過去に Python で値だけ書いた跡と推測した。未検証。
- 設定前後に `_Override` を確かめてから保存する、をチェック項目にする。

### 2. 読み戻しは `ListClassicDeviceOptions`（`GetProperties` では読めない欄がある）
- `ListClassicDeviceOptions` は `_Override` が false の欄を「空」として返す。値が入っていても空に見えるので、保存データ（T3D 書き出し等）と突き合わせて、ずれを検出する。
- `ObjectToolset.GetProperties` で `bAllowItemDrop_Override` のような欄を直接読むと「読めない」で失敗する。`ListClassicDeviceOptions` なら値と上書き状態（「上書きしない」→「はい」）の両方が見える。片側だけ確認（v43.12）。
- アセット参照の欄はラベルが空表示になるが、中身は正常なことがある。
- 過去の記録に書かれた設定値は信じず、レベルから今の値を読む。記録上オフでコードもその前提だったのに、実際のレベルではオンだった例がある（撃破通知の設定。片側だけ確認（v43.00））。
- 外部アクターは MCP で書いた時点で自分のアカウントのロックになる。保存後に「LOCKED by 自分」と出るのは正常で、他人のロックと区別して読む。

### 3. 書き込みが他の欄を副作用で変える
- ゼロ重力系のゾーンの開始時設定を書いたら、重力の上書き値が -500000000 から 100 倍に変わった。片側だけ確認（v43.12）。
- 書く前に全欄を控え、書いた直後と保存後に全欄を比較して、意図しない変更を戻す。欄名は推測せず `ListClassicDeviceOptions` で確かめる（`ngravityOverride` のような誤った名前では読めずに失敗する）。

### 4. `SetClassicDeviceOption` が受け付けない欄の回避
| 欄 | 症状 | 回避 |
|---|---|---|
| Cinematic Sequence Device の「シーケンス」 | 「許可値にない（Allowed values が空）」で拒否。参照の形を変えても同じ | `ObjectToolset.SetProperties` で `Sequence` に参照を書く。他の設定（視認性・完了状態）は `SetClassicDeviceOption` で書ける。片側だけ確認（v43.00〜v43.12、複数回） |
| 依存設定が無効な欄（ターゲットのロックオンなど） | 変更不可 | 先に依存するオプションを変える |
| デバイスの `InternalTag` に新しいタグ class | 「not valid Class」 | Verse に class を追加してビルドしてから指定する |
| Audio Player の自作 SoundWave | 許可値ではない | [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md) の 7 |
- 複製した直後のシーケンスをデバイスに設定すると失敗することもあり、`execute_python` 経由に切り替えて書けた例がある。確実な手順は確かめていない。

### 5. 既定でオンの設定を疑う
- **トリガー装置の「プレイヤーによる起動 / 乗り物による起動 / 水による起動」は既定でオン**。シーケンスからの合図だけで動かすトリガー（小道具の出し入れなど）をエリア中央の床に置くと、プレイヤーが戻ってきたときに踏んで作動し、消したはずの物がまた出た。シーケンスからの合図だけで動かすトリガーは 3 つの起動をオフにする。未検証（ログに作動が出ないため原因は見立て。修正後の確認は未実施）。
- **Third Person Controls は既定で `AddToPlayersOnStart` がオン**で、意図せず全員に付く。使う場面だけ付けるならオフにする。
- 他の用途向けに作ったカメラデバイスを流用するときは、元の用途専用の設定（プレイヤーを隠す設定など）が残っていないか洗い直す（[CameraDevicesForPublishing](CameraDevicesForPublishing.md) の「共有のカメラ制御デバイス」）。

### 6. クラスデザイナー・島設定でしか変えられないもの
- **他プレイヤーの頭上のネームプレート距離**: v43.12 時点では、Verse に切り替え API は無い（`hud_element_identifier` にも無い）。標準 HUD を隠しても残る（HUD 要素ではない）。島設定とクラスデザイナーで設定し、名前設定は「名前を見られる側」のクラスで効くとツールチップから判断した。選べる最大距離は 10 m 刻み。隣のスタンドとの距離を MCP で読んだ位置から計算し、20 m では隣が入るため 10 m にした。未検証（実機での見え方は見ていない）。
- **アイテムのドロップ許可（`bAllowItemDrop`）**: クラスデザイナーにあるが、v43.12 時点では、Verse に「落とせるか」を決める API は無い → [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md) の 2。

### 7. 個別デバイスのメモ
- **グラインドレールの形**: エディタで見える `Spline` は表示用で、ゲームへ送られるのはアクターの `SplinePoints`（`SplinePoint_Serializable` の配列、アクター相対。初期は 0→1000cm の 2 点の直線）。Python でスプラインを編集しても実機では直線のままだった。`SplinePoints` を点数・接線（カスタム接線 = 区間角度 × 半径）込みで書き換える。片側だけ確認（修正後に実機で反映されたことを見た）。
  - Verse から使えるのは `Enable` / `Disable` / `SetRailColor` / `Hide` / `Show` / `StartedGrindingEvent` / `EndedGrindingEvent` のみ（v43.00〜v43.10）。乗せる・速度変更・横移動の命令は無い。レーンを増やして「ジャンプ + 左右」で乗り移る設計にした。
  - `PlaceDevice` は「レールのメッシュ component を読めない」エラーを返すがアクターは作られるので、2 重配置に注意。エディタで直したレールがセッションに反映されない報告もあり、「レールを少し動かして戻す」を試す。グラインド中はアニメ再生が止まることがあり、止まっていたら流し直す。
- **map_indicator_device の Objective Pulse が出ない不具合**: 「複数回（20 回ほど）Activate すれば出る」という回避策を実装した（有効 → 無効 → 有効のリセット付き）。マップにもアイコンが出る副作用があり、採用しなかった。未検証。
- **分析（Analytics）デバイスは送信してもログを残さない**: 送る側（効果 component など）で「送信: <ルール>（プレイヤー番号）」を Print してテストプレイで確認する。プレイヤー名は取れないので `Playspace.GetPlayers()` の番号を出す。報酬ルール全体のログは XP を含む全発火が出るため、計測だけ見たいときは分析の効果側に出す。片側だけ確認（v43.10）。
- **死んだイベントバインディング**: 送り元デバイスが削除済み、またはイベント名が `None` のバインディングは `RemoveEventBinding` で消せなかった。バインディングは送り先アクタの `CachedGameplayEventBindings` に保存され、メモリ上は送り先の関数プロパティ（トリガーなど）の `EventSubscriptions` として見える。消すものだけが入っていることを確認してから、そのプロパティを空にして外し、全デバイスを再列挙して 0 本を確認した。片側だけ確認（v43.12）。

## アンチパターン
- Python で値だけ書き、`_Override` を確かめずに「設定した」とする。
- `ListClassicDeviceOptions` の「空」をそのまま未設定と読む（`_Override` が false なだけのことがある）。
- 設定を書く前に全欄を控えず、書いた後に他の欄を比べない。
- 過去の記録の設定値を、レベルから読み直さずに前提にする。
- シーケンス合図だけで動かすトリガーを、起動オプションがオンのまま踏める場所に置く。

## 関連
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [ApiVersionMigration](ApiVersionMigration.md)
