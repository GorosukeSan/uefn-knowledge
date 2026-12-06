# カメラの公開可否（Scene Graph カメラとカメラデバイスの選び方）

> 要約: 公開する島でプレイヤーのカメラを切り替えるとき、Scene Graph カメラとカメラデバイスのどちらを使うか、公開面の判断だけをまとめた参照ページ。v44.00 で Scene Graph カメラの `@experimental` が外れ、公開できるようになった。`fort_field_of_view_camera_modifier` はまだ experimental。デバイスの使い方は [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)、Scene Graph カメラの API は [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)。
> 対象: UEFN v44.00 ／ 確かさ: 公開可否は v44.00 の digest の宣言とリリースノート。実際の公開検証は未検証

## 問題 / 背景
- v44.00 で `camera_component` 一式・`camera_director_component`・`modifier` / `modifier_stack`・`/Fortnite.com/SceneGraphCameras` の部品モディファイア（attach to entity / boom arm / offset / collision push / set translation / set rotation / panning framing / dolly framing）から `@experimental` が外れた（digest の宣言）。v44.00 のリリースノートには「正式版で、島を公開できる」とある。実際の公開検証を通るかは未検証。
- まだ公開できないもの: `fort_field_of_view_camera_modifier`（v44.00 で追加、`@experimental`）。使うと保存時に「実験的機能です。削除してから公開してください」が出る（[SessionValidationErrors](SessionValidationErrors.md)）。
- v44.00 で消えたもの: `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`（ビルドで確認（v44.00））、`FarClippingPlaneDistance`（digest の宣言）。v43.10 から `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` は `<epic_internal>`（3593）のまま。
- 既知の制限（v44.00 のリリースノート）: Scene Graph カメラを使っていても、キャラクターの向きとインタラクト距離は Fortnite カメラ基準のまま。ディレクター自身の `CameraModifiers` は映すカメラに効かない。

## 解決策

### 1. どちらを使うか
| 条件 | 選ぶもの |
|---|---|
| コードで構図を細かく作る（対象を画面の位置に収める、肩越し、壁押し出し、実行時に FOV を変える） | Scene Graph カメラ（[SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)） |
| エディタの設定だけで済む固定点・Orbit・シネマティック | カメラデバイス（[CameraDevices](../03_UI_Presentation/CameraDevices.md)） |
| 既にデバイスで動いている公開済みの島 | そのまま（移す理由が無ければ移さない） |
| 見下ろし・横スクロールで操作の向きを合わせたい | どちらでも Third Person Controls / Side Scroller Controls デバイスを併用する（Scene Graph カメラの向き・インタラクト距離の制限の回避策。v44.00 のリリースノート） |
- FOV を実行時に変える: Scene Graph カメラなら `perspective_camera_component.FieldOfView`（ラジアン）を書き換える。`fort_field_of_view_camera_modifier` は experimental なので公開する島では使わない。デバイスでは FOV 違いのデバイスを並べて付け替える（[CameraDevices](../03_UI_Presentation/CameraDevices.md) の 5）。
- Scene Graph カメラとカメラデバイスを併用すると Scene Graph が優先した（片側だけ確認（v43.10）。[CameraDevices](../03_UI_Presentation/CameraDevices.md) の 8）。

### 2. 公開前の確認
- `@experimental` の宣言（digest）と全 `.verse` を突き合わせて、experimental を使っていないか洗い出す（同名の自作変数の誤検出は除く）。v44.00 では camera 系で残るのは FOV モディファイアくらいだが、Input / Navigation / LootPools など他の experimental も同じ方法で見つける。
- レベルの全 entity と prefab に、experimental の component が残っていないかも確かめる。

### 3. v43.10〜v43.12 で退避していたカメラ部品を戻す
- 退避の形（クラス・`@editable`・enum は残し、experimental に触れる部分だけコメントアウトし、選ばれたら「無効」と Print で知らせる）にしてあれば、v44.00 でコメントを戻して使える。dampen モディファイア・Far clipping・orbit / fixed point を使っていた行は戻さず、部品モディファイアで組み直す。
- 当時の退避手順（確認済み（v43.10。ビルドと MCP の読み戻し））: `using` ごとコメントアウトするのが呼び出し側まで含めた直し方。Scene Graph カメラを使う処理は「モード = Component」の分岐だけに閉じ込めておく。定点カメラは元の Camera entity と同じ位置・角度・FOV（ラジアン換算込み）にデバイスを移し、prefab から Camera entity を削除して全インスタンスへ反映する（個別に消しても prefab 由来の entity は戻る）。

### 4. 共有のカメラ制御デバイス（Third Person Controls など）は、付けた回数を数えない
未検証（コードと digest の確認まで。実機では見ていない）。
- 1 台の Third Person Controls を、機能 A と機能 B が同じ 1 台として使うと、片方の `RemoveFrom` でもう片方の分が外れた。デバイスは付けた回数を数えず、「他の人の分まで外す RemoveFromAll」も無い。人ごとに取得・解放・強制解放を数える持ち主（参照カウント）を 1 つ作り、全機能をその経由で付け外しする。Scene Graph カメラの回避策として Third Person Controls を使うときも同じ。
- ほかの食い違い: リスポーンでカメラデバイスが外れると「記録は一人称・画面は三人称」になる → リスポーンの通知で記録も戻す。切り替えカメラは終了処理が無く、途中停止で固定カメラが残った。飛行用の Orbit Camera は 1 台を付け外しするだけにし、タグで探して見つからなければ通常カメラのまま飛ぶ（フェイルセーフ）。
- 借り物のカメラは、元の用途の設定を引き継ぐ。別の用途で作った Orbit Camera の「プレイヤーを隠す」がオンのまま借用し、プレイヤーの姿が消えた。流用時は元の用途専用の設定を洗い直す。Third Person Controls は既定で `AddToPlayersOnStart` がオンで、意図せず全員に付く（[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) の 5）。

## アンチパターン
- 公開予定の島で `@experimental` のカメラ部品（v44.00 時点では `fort_field_of_view_camera_modifier`）を使う。
- 「Scene Graph カメラは公開できない」という v43 までの前提のまま、デバイスで無理に構図を作る。
- Scene Graph カメラだけ入れて、向き・インタラクト距離のずれを放置する（Third Person Controls / Side Scroller Controls を併用する）。
- 共有カメラデバイスの付け外しを、機能ごとに直接行う。

## 関連
- [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
