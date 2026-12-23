# カメラの公開可否（Scene Graph カメラとカメラデバイスの選び方）

> 要約: 公開する島でカメラを切り替えたいけれど、Scene Graphカメラは使っていいのか、デバイスにすべきか。迷ったときの判断材料をまとめます。
> 対象: UEFN v44.00 ／ 確かさ: 公開可否は v44.00 の digest の宣言とリリースノート。実際の公開検証は未検証

## 公開できるもの、できないもの

この記事は、公開できるかどうかの判断だけをまとめています。デバイスの使い方は[03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)、Scene GraphカメラのAPIは[03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)を見てください。

v44.00で、Scene Graphカメラの`@experimental`が外れました。`camera_component`一式、`camera_director_component`、`modifier` / `modifier_stack`と、`/Fortnite.com/SceneGraphCameras`の部品モディファイアが対象です。部品はattach to entity / boom arm / offset / collision push / set translation / set rotation / panning framing / dolly framingです。

v44.00のリリースノートには「正式版で、島を公開できる」とあります。ただ、実際に公開の検証を通るかは、まだ確認していません。

まだ公開できないのは、v44.00で追加された`fort_field_of_view_camera_modifier`です。こちらは`@experimental`のままで、使うと保存時に「実験的機能です。削除してから公開してください」が出ます（[SessionValidationErrors](SessionValidationErrors.md)）。

v44.00で消えたものは、`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`と`FarClippingPlaneDistance`です。`fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier`は、v43.10から`<epic_internal>`（3593）のままです。

既知の制限もあります。Scene Graphカメラを使っていても、キャラクターの向きとインタラクト距離はFortniteカメラ基準のままです。また、ディレクター自身の`CameraModifiers`は、映すカメラに効きません。

## 使い分けと注意点

### 1. どちらを使うか

| やりたいこと | 選ぶもの |
|---|---|
| コードで構図を細かく作る（対象を画面の位置に収める、肩越し、壁押し出し、実行時にFOVを変える） | Scene Graphカメラ（[SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)） |
| エディタの設定だけで済む固定点・Orbit・シネマティック | カメラデバイス（[CameraDevices](../03_UI_Presentation/CameraDevices.md)） |
| すでにデバイスで動いている公開済みの島 | そのまま（理由が無ければ移さない） |
| 見下ろし・横スクロールで操作の向きを合わせたい | どちらでもThird Person Controls / Side Scroller Controlsデバイスを併用 |

v43までは「Scene Graphカメラは公開できない」という前提でしたが、今はデバイスで無理に構図を作らなくて大丈夫です。ただ、向きとインタラクト距離がずれる場合は、表の最後の行のデバイスを併用してあげましょう。

実行時にFOVを変えたい場合、Scene Graphカメラなら`perspective_camera_component.FieldOfView`（ラジアン）を書き換えます。デバイスの場合は、FOV違いのデバイスを並べて付け替えます（[CameraDevices](../03_UI_Presentation/CameraDevices.md)の5）。

Scene Graphカメラとカメラデバイスを併用したときは、Scene Graphが優先されました（[CameraDevices](../03_UI_Presentation/CameraDevices.md)の8）。

### 2. 公開前の確認

digestの`@experimental`の宣言と、全部の`.verse`を突き合わせて、使っていないか洗い出してください。同じ名前の自作変数は、誤検出なので除きます。

v44.00でカメラ系に残るのはFOVモディファイアくらいですが、Input / Navigation / LootPoolsなども同じ方法で見つけられます。レベルの全entityとprefabに、experimentalのcomponentが残っていないかも確かめてください。

### 3. v43.10〜v43.12で退避していたカメラ部品を戻す

クラス・`@editable`・enumを残して、experimentalに触れる部分だけコメントアウトしていた場合の話です。この形なら、v44.00でコメントを戻すだけで使えます。

ただし、dampenモディファイア、Far clipping、orbit / fixed pointを使っていた行は戻さず、部品モディファイアで組み直します。

当時の退避は、`using`ごとコメントアウトして、呼び出し側まで直すやり方でした。Scene Graphカメラの処理は「モード = Component」の分岐だけに閉じ込めておきます。定点カメラは、元のCamera entityと同じ位置・角度・FOV（ラジアン換算込み）にデバイスを移します。そのうえで、prefabからCamera entityを削除して全インスタンスへ反映します。個別に消しても、prefab由来のentityは戻ってきます。

### 4. 共有のカメラ制御デバイス（Third Person Controlsなど）は、付けた回数を数えない

この節は、コードとdigestの確認までで、実機ではまだ確認していません。

1台のThird Person Controlsを機能Aと機能Bで使うと、片方の`RemoveFrom`で、もう片方の分も外れてしまいます。デバイスは付けた回数を数えてくれません。「他の人の分まで外すRemoveFromAll」もありません。

そこで、人ごとに取得・解放・強制解放を数える持ち主（参照カウント）を1つ作ります。全部の機能は、そこを経由して付け外ししましょう。Scene Graphカメラの回避策として使う場合も同じです。

ほかにも、食い違いが起きる場面があります。

- リスポーンでカメラデバイスが外れると、記録は一人称なのに画面は三人称になる。リスポーンの通知で記録も戻します。
- 切り替えカメラに終了処理が無く、途中で止めたら固定カメラが残った。
- 飛行用のOrbit Cameraは、1台を付け外しするだけにする。タグで探して見つからなければ、通常カメラのまま飛びます（フェイルセーフ）。

借り物のカメラは、元の用途の設定を引き継ぎます。別の用途で作ったOrbit Cameraを「プレイヤーを隠す」がオンのまま借りて、プレイヤーの姿が消えたことがあります。流用するときは、元の用途だけの設定を洗い直してください。

Third Person Controlsは、既定で`AddToPlayersOnStart`がオンです。気づかないうちに全員に付くので注意してください（[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)の5）。

## 確認したこと
- digestの宣言とリリースノートで確認（v44.00）: `@experimental`が外れたもの、FOVモディファイア、`FarClippingPlaneDistance`の削除、既知の制限。
- ビルドで確認（v44.00）: dampen系モディファイアの削除。
- 確認済み（v43.10。ビルドとMCPの読み戻し）: 3の退避手順。
- 片側だけ確認（v43.10）: 併用するとScene Graphが優先されること。
- 未検証: 実際の公開検証を通るかどうか。4の内容（コードとdigestの確認まで）。

## 関連
- [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
