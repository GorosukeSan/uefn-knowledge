# クラシックデバイス・クラスデザイナーの設定（値と _Override、書き込みの副作用）

> 要約: 従来デバイスの設定を書いたのに効かない、読んだら空、書いたら別の欄が変わった。そんなときの原因と、読み戻し・退避の手順をまとめます。
> 対象: UEFN v44.10

## まず、なぜ効かないのか

従来デバイスの設定欄の多くは、値そのものと、別のbool（`<名前>_Override`）の2本立てになっています。`_Override`がfalseのままだと、値を書いてもデフォルトのまま動きます。

Pythonの`set_editor_property`で値だけを書くと、`_Override`が付きません。見た目は設定済みなのに効かない、という跡が残ってしまいます。

MCPやPythonで設定を書く前と後や、デフォルトでオンの設定を疑うときに読んでください。なお、v44.00で`DeviceToolset`は`CreativeDeviceTools.CreativeDeviceSubsystem`などに入れ替わりました（[ApiVersionMigration](ApiVersionMigration.md)）。このページの手順は、v43.xの名前で書いています。

## 読み書きの手順

### 1. 書き込みは専用の経路で行い、`_Override`ごと立てる

値を書くときは、`DeviceToolset.SetClassicDeviceOption`を使ってください。ツールの説明にも「`_Override`を立てて書く」とあります。`set_editor_property`で値だけを書いても反映されません。

値は入っているのに`_Override`がfalse、という欄もあります。保存する前に、`_Override`を見ることをチェック項目にしておくと安心です。

### 2. 読み戻しは`ListClassicDeviceOptions`（`GetProperties`では読めない欄がある）

`ListClassicDeviceOptions`は、`_Override`がfalseの欄を「空」として返します。値が入っていても空に見えるので、そのまま未設定とは読まないでください。保存データ（T3D書き出し等）と突き合わせると、ずれを見つけられます。

`bAllowItemDrop_Override`のような欄は、`ObjectToolset.GetProperties`で直接読むと「読めない」で失敗します。`ListClassicDeviceOptions`なら、値と上書き状態（「上書きしない」→「はい」）の両方が見えます。

アセット参照の欄はラベルが空で表示されますが、中身は入っていることがあります。

また、過去の記録の設定値は信じすぎず、レベルから今の値を読み直しましょう。

外部アクターは、MCPで書いた時点で自分のアカウントのロックになります。保存後に「LOCKED by自分」と出るのは正常なので、他人のロックと区別して読んでください。

### 3. 書き込みが他の欄を副作用で変える

v43.12で、ゼロ重力系のゾーンの開始時設定を書いたら、重力の上書き値が-500000000から100倍に変わったことがあります。

そのため、書く前に全部の欄を控えておきます。書いた直後と保存後に比べて、意図しない変更は戻してください。欄の名前は推測せず、`ListClassicDeviceOptions`で確かめます。`ngravityOverride`のような誤った名前だと、読めずに失敗します。

### 4. `SetClassicDeviceOption`が受け付けない欄の回避

| 欄 | 症状 | 回避 |
|---|---|---|
| Cinematic Sequence Deviceの「シーケンス」 | 「許可値にない（Allowed valuesが空）」で拒否。参照の形を変えても同じ | `ObjectToolset.SetProperties`で`Sequence`に参照を書く。他の設定（視認性・完了状態）は`SetClassicDeviceOption`で書ける（v43.00〜v43.12、複数回） |
| 依存設定が無効な欄（ターゲットのロックオンなど） | 変更不可 | 先に依存するオプションを変える |
| デバイスの`InternalTag`に新しいタグclass | 「not valid Class」 | Verseにclassを追加してビルドしてから指定する |
| Audio Playerの自作SoundWave | 許可値ではない | [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の7 |

複製した直後のシーケンスをデバイスに設定して、失敗したことがあります。このときは、`execute_python`経由に切り替えると書けました。

### 5. デフォルトでオンの設定を疑う

トリガー装置の「プレイヤーによる起動 / 乗り物による起動 / 水による起動」は、デフォルトでオンです。置いただけで、意図しない相手にも反応します。

たとえば、シーケンスからの合図だけで動かすトリガーをエリア中央の床に置くと、通りかかったプレイヤーが踏んでも作動します。合図だけで動かすトリガーは、3つの起動をオフにしてください。

Third Person Controlsも、デフォルトで`AddToPlayersOnStart`がオンです。使う場面だけ付けたい場合は、オフにしてあげます。

他の用途で作ったカメラデバイスを流用するときは、プレイヤーを隠すなどの設定が残っていないか洗い直しましょう（[CameraDevicesForPublishing](CameraDevicesForPublishing.md)の「共有のカメラ制御デバイス」）。

## Verseから変えられないもの

### 6. クラスデザイナー・島設定でしか変えられないもの

他プレイヤーの頭上のネームプレートの距離は、v43.12時点ではVerseから切り替えられません（`hud_element_identifier`にもありません）。HUD要素ではないので、標準HUDを隠しても残ります。島設定とクラスデザイナーで設定します。

名前の設定は、ツールチップから「名前を見られる側」のクラスで効くと読めます。最大距離は10 m刻みで選びます。隣のスタンドとの距離をMCPで読んだ位置から計算して、隣が入らない値にします。

アイテムのドロップ許可（`bAllowItemDrop`）はクラスデザイナーにあります。一方、v43.12時点のVerseには「落とせるか」を決めるAPIがありません（[CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)の2）。

## 個別のデバイス

### 7. 個別デバイスのメモ

グラインドレールの形は、エディタで見える`Spline`が表示用、という点に注意です。ゲームへ送られるのは、アクターの`SplinePoints`（`SplinePoint_Serializable`の配列、アクター相対）です。初期値は0→1000cmの2点の直線です。

Pythonでスプラインを編集しても、実機では直線のままでした。`SplinePoints`を、点数と接線（カスタム接線 = 区間角度 × 半径）込みで書き換えてください。

Verseから使えるのは、`Enable` / `Disable` / `SetRailColor` / `Hide` / `Show` / `StartedGrindingEvent` / `EndedGrindingEvent`だけです（v43.00〜v43.10）。乗せる、速度を変える、横に移動する命令はありません。

`PlaceDevice`は「レールのメッシュcomponentを読めない」エラーを返しますが、アクターは作られます。2重配置に注意してください。グラインド中はアニメが止まることがあるため、止まっていたら流し直します。

分析（Analytics）デバイスは、送信してもログを残しません。送る側（効果componentなど）で「送信: <ルール>（プレイヤー番号）」をPrintして、テストプレイで確認しましょう。プレイヤー名は取れないので、`Playspace.GetPlayers()`の番号を出します。報酬ルール全体のログはXPを含む全発火が出るので、計測だけ見たいときは分析の効果側に出してください。

送り元が削除済み、またはイベント名が`None`のイベントバインディングは、`RemoveEventBinding`で消せませんでした。バインディングは送り先アクタの`CachedGameplayEventBindings`に保存されます。メモリ上は、送り先の関数プロパティ（トリガーなど）の`EventSubscriptions`として見えます。

消すものだけが入っていることを確認してから、そのプロパティを空にして外します。その後、全デバイスを再列挙して0本になったかを見てください。

## v44.10とMCPの一括配置

### 8. v44.10で変わる読み書き

v44.10では、`ListClassicDeviceOptions`が、各オプションに`defaultValue`と`bIsDefault`（デフォルトのままか）を返します（島設定・シネマティックシーケンス・Audio Playerのオプション）。過去の記録に頼らなくても、5の洗い出しや2の読み戻しに使えます。

数値は、`currentValue`（例: "1.000000"）をそのまま`SetClassicDeviceOption`に渡して通りました。

ただし、アセット参照は往復できません。シネマティックのSequenceに`ObjectToolset.SetProperties`で入れた後、`currentValue`（`/Script/LevelSequence.LevelSequence'…'`の形）を渡しても拒否されます。許容値は空の1件のままです。

4の拒否される欄は、v44.10でも直っていません。Sequenceは「not an allowed value」になり、Audio Playerの自作SoundWaveは保存後も許容値に入りません。回避策（`ObjectToolset.SetProperties`で`sequence`に`{"refPath"}`、`execute_python`）は通ります。

仕掛けがコンポーネントに保存するユーザーオプションは、`コンポーネントのクラス名.オプション名`の形で一覧に出るようになりました。島設定では、ボイスチャットの空間化・遮蔽・聴取角度、テストプレイヤー、ビジュアルバディ、ダイナミックチームの項目が増えて見えます。

これは以前からある設定で、v44.00までは一覧に出なかっただけです。版の間でオプションを比べるときは、新機能と取り違えないでください。島設定の音楽・コスメ用コンポーネントのユーザーオプションは、v44.10でも一覧に出ません。

### 9. 仕掛けをMCPで一括で置いて読むときの注意

v44.10では、`AddToSceneFromAsset`がエラーを返しても、アクターは置かれていることがあります。レース、セーブポイント、投票、グラインドレールのように、ミニゲームやGameStateを構築スクリプトで読む仕掛けは、「プロパティの読み取りを試行するためのアクセスはありません」を返します。それでもオプションは読めるので、付けたラベルで探し直してください。

エディタが自動保存などの重い処理をしている間は、呼び出しが「the Unreal Editor is running a slow task」で断られます。少し待って呼び直せば大丈夫です。

ギャラリーのようなプレイセットは、置くと`FortPlaysetRoot`になり、「has no use」が返ります。仕掛けではないので対象から外します。小道具や入れ物など、オプションが0件の物もあります。

置いて消すだけでも、途中で自動保存が走ることがあります。すると、消した物の外部アクターのパッケージが「削除待ち」で未保存に残ります。最後に未保存の一覧を見て、自分が置いた物だけならレベルを保存して片付けましょう。

## 関連
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [ApiVersionMigration](ApiVersionMigration.md)
