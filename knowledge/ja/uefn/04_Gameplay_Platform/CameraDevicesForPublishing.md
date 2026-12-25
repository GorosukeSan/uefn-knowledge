# カメラの公開可否（Scene Graph カメラとカメラデバイスの選び方）

> 要約: 公開する島でカメラを切り替えたいけれど、Scene Graphカメラは使っていいのか、デバイスにすべきか。迷ったときの判断材料をまとめます。
> 対象: UEFN v44.00

## 公開できるもの、できないもの

この記事は、公開できるかどうかの判断だけをまとめています。デバイスの使い方は[03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)、Scene GraphカメラのAPIは[03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)を見てください。

v44.00で、Scene Graphカメラの`@experimental`が外れました。`camera_component`一式、`camera_director_component`、`modifier` / `modifier_stack`と、`/Fortnite.com/SceneGraphCameras`にある標準のモディファイアが対象です。標準のモディファイアはattach to entity / boom arm / offset / collision push / set translation / set rotation / panning framing / dolly framingです。

v44.00のリリースノートには「正式版で、島を公開できる」とあります。

まだ公開できないのは、v44.00で追加された`fort_field_of_view_camera_modifier`です。こちらは`@experimental`で、使うと保存時に「実験的機能です。削除してから公開してください」が出ます（[セッション開始・保存時の検証エラーとアセット破損](SessionValidationErrors.md)）。

v44.00で消えたものは、`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`と`FarClippingPlaneDistance`です。`fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier`は、v43.10から`<epic_internal>`（3593）のままです。

既知の制限もあります。Scene Graphカメラを使っていても、キャラクターの向きとインタラクト距離はFortniteカメラ基準のままです。また、ディレクター自身の`CameraModifiers`は、映すカメラに効きません。

## 使い分けと注意点

### 1. どちらを使うか

| やりたいこと | 選ぶもの |
|---|---|
| コードで構図を細かく作る（対象を画面の位置に収める、肩越し、壁にめり込ませない、実行時にFOVを変える） | Scene Graphカメラ（[Scene Graphカメラ](../03_UI_Presentation/SceneGraphCamera.md)） |
| エディタの設定だけで済む固定点・Orbit・シネマティック | カメラデバイス（[カメラデバイスでの演出](../03_UI_Presentation/CameraDevices.md)） |
| すでにデバイスで動いている公開済みの島 | そのまま（理由が無ければ移さない） |
| 見下ろし・横スクロールで操作の向きを合わせたい | どちらでもThird Person Controls / Side Scroller Controlsデバイスを併用 |

v43までは「Scene Graphカメラは公開できない」という前提でしたが、今はデバイスで無理に構図を作らなくて大丈夫です。ただ、向きとインタラクト距離がずれる場合は、表の最後の行のデバイスを併用してあげましょう。

実行時にFOVを変えたい場合、Scene Graphカメラなら`perspective_camera_component.FieldOfView`（ラジアン）を書き換えます。デバイスの場合は、FOV違いのデバイスを並べて付け替えます（[カメラデバイスでの演出](../03_UI_Presentation/CameraDevices.md)の5）。

v43.10でScene Graphカメラとカメラデバイスを併用したときは、Scene Graphが優先されました（[カメラデバイスでの演出](../03_UI_Presentation/CameraDevices.md)の8）。

### 2. 公開前の確認

digestの`@experimental`の宣言と、全部の`.verse`を突き合わせて、使っていないか洗い出してください。同じ名前の自作変数は、誤検出なので除きます。

v44.00でカメラ系に残るのはFOVモディファイアくらいですが、Input / Navigation / LootPoolsなども同じ方法で見つけられます。レベルの全entityとprefabに、experimentalのcomponentが残っていないかも確かめてください。

### 3. v43.10〜v43.12で無効にしていたカメラのコードを戻す

クラス・`@editable`・enumを残して、experimentalに触れる部分だけコメントアウトしていた場合の話です。この形なら、v44.00でコメントを戻すだけで使えます。

ただし、dampenモディファイア、Far clipping、orbit / fixed pointを使っていた行は戻さず、標準のモディファイアで組み直します。

v43.xで無効にするときは、`using`ごとコメントアウトして、呼び出し側も直す必要がありました。Scene Graphカメラの処理は「モード = Component」の分岐の中だけに書いておきます。固定点カメラは、元のCamera entityと同じ位置・角度・FOV（ラジアン換算込み）にデバイスを移します。そのうえで、prefabからCamera entityを削除して全インスタンスへ反映します。個別に消しても、prefab由来のentityは戻ってきます。

### 4. 共有のカメラ制御デバイス（Third Person Controlsなど）は、付けた回数を数えない

複数の機能から1台のThird Person Controlsを使う場合は、付け外しを1か所にまとめます。v44.10のdigestにあるのは、操作のスタックに積む`AddTo(Agent)`と、そこから外す`RemoveFrom(Agent)`だけです。「どの機能が付けた分か」を渡す引数はありません。`RemoveFromAll()`は、全員から外す関数です。

そこで、人ごとに取得・解放・強制解放の回数を数えて管理するクラス（参照カウント）を1つ作ります。全部の機能は、そこを経由して付け外ししましょう。Scene Graphカメラの回避策として使う場合も同じです。

ほかにも、記録と画面が食い違わないように、次の3つを入れておきます。

- リスポーンの通知で、いまのカメラの記録も戻す。
- 切り替えカメラには、途中で止めたとき用の終了処理を書く。
- 飛行用のOrbit Cameraは、1台を付け外しするだけにする。タグで探して見つからなければ、通常カメラのまま飛びます（フェイルセーフ）。

流用したカメラには、元の用途の設定が残っています。別の用途で作ったOrbit Cameraを「プレイヤーを隠す」がオンのまま使うと、プレイヤーの姿が消えます。流用するときは、元の用途のための設定を見直してください。

Third Person Controlsは、デフォルトで`AddToPlayersOnStart`がオンです。気づかないうちに全員に付くので注意してください（[クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)の5）。

## 関連
- [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
- [クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)
