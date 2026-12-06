# カメラデバイスでの演出（固定点・Orbit・Third Person Controls）

> 要約: カメラデバイスでプレイヤーのカメラを切り替えるとき（プレビュー、固定視点、会話、演出）の使い分けと罠。付与の順序は「前を `RemoveFrom` → テレポート → 次を `AddTo`」。固定点カメラは体をカメラの向きへ引っ張るので Third Person Controls で向きを固定する。カメラデバイスの FOV は v44.00 時点では実行時に Verse から変えられない（Scene Graph カメラは別。SceneGraphCamera の 7）ので FOV 違いのデバイスを付け替える。共有のカメラ制御デバイスは付けた回数を数えない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 問題 / 背景
- v44.00 で Scene Graph のカメラ（`camera_component` 一式と部品モディファイア）が正式版になり、公開する島でも使えるようになった（digest の宣言、v44.00 のリリースノート。実際の公開での検証は未確認）。カメラデバイスは「必須の代替」から「選択肢の 1 つ」になった。選び方は [04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md)、Scene Graph カメラの API は [SceneGraphCamera](SceneGraphCamera.md)。
- デバイス版は Verse から変えられる項目が少ない（FOV、回転中心など）が、エディタの設定だけで組め、既に動いている島はそのまま使える。
- Third Person Controls / Side Scroller Controls デバイスは、Scene Graph カメラを使うときにも「キャラクターの向きとインタラクト距離が Fortnite カメラ基準のまま」という制限の回避策になる（v44.00 のリリースノート。[SceneGraphCamera](SceneGraphCamera.md)）。

## 解決策

### 1. Scene Graph 版とデバイス版を enum で切り替えられる形にしておく
- デバイス（`gameplay_camera_fixed_point_device` / `gameplay_camera_orbit_device` / `cinematic_sequence_device`）と Scene Graph 版を、`camera_mode := enum{Device, Component}` のような切替で持っておくと、片方に不具合が出たときに戻せる。v44.00 では Component 側も公開できる。
- `gameplay_camera_device` は abstract で、`@editable` の型にできない。具象型（固定点・Orbit など）ごとに `@editable` を用意する。
- v44.00 で Component 側へ移すときは、v44.00 で消えた dampen モディファイアと Far clipping を使っていないか、experimental のまま残った `fort_field_of_view_camera_modifier` を使っていないかを先に確かめる（[SceneGraphCamera](SceneGraphCamera.md)）。

### 2. 付与・解除の順序
- カメラを切り替えるときは「前のカメラを `RemoveFrom` → プレイヤーを立ち位置へテレポート → 次のカメラを `AddTo`」。
- **テレポートはカメラの付与より必ず先**。後だと、カメラが元の位置から追いかけて見える。
- カメラの解除は終了処理の 1 か所にまとめる（途中退出・ラウンド終了で取り残さない）。
- 途中参加者にも付けるなら、`PlayerAddedEvent` で付与する。

### 付与の順序を守るサンプル（途中参加者にも付ける）
（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。ゾーンに入ったプレイヤーを固定視点の位置へ移す
camera_spot_device<public> := class(creative_device):
    @editable Zone:mutator_zone_device = mutator_zone_device{}
    @editable StandPoint:creative_prop = creative_prop{}
    @editable DefaultCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}
    @editable SpotCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}

    OnBegin<override>()<suspends>:void =
        Zone.AgentEntersEvent.Subscribe(OnEntered)
        Zone.AgentExitsEvent.Subscribe(OnExited)
        Playspace := GetPlayspace()
        # すでにいるプレイヤーと、あとから参加するプレイヤーの両方に付ける
        for (Player : Playspace.GetPlayers()):
            DefaultCamera.AddTo(Player)
        Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)

    OnPlayerAdded(Player:player):void =
        DefaultCamera.AddTo(Player)

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, DefaultCamera, SpotCamera, true)

    OnExited(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, SpotCamera, DefaultCamera, false)

    # 順序: 前のカメラを RemoveFrom → テレポート → 次のカメラを AddTo
    SwitchCamera(Player:player, Old:gameplay_camera_fixed_point_device, New:gameplay_camera_fixed_point_device, MoveToStand:logic):void =
        Old.RemoveFrom(Player)
        if (MoveToStand?, Character := Player.GetFortCharacter[]):
            Transform := StandPoint.GetTransform()
            if (Character.TeleportTo[Transform.Translation, Transform.Rotation]) {}
        New.AddTo(Player)
```
ゾーンの出入りで付け替える場合の形。入るときだけテレポートし、出るときは付け替えだけにする（`MoveToStand` で分ける）。

### 3. 固定点カメラは体をカメラの向きへ引っ張る: Third Person Controls で向きを固定する
- 固定点カメラを付けると、キャラクターがカメラと同じ向きを向き、正面から撮りたいのに後ろ姿になる。
- `gameplay_controls_third_person_device` を同時に `AddTo` し、`facingDirection = Fixed`、`fixedFacingAngle` で体の向きを決める。範囲の出入りで付け外しする。
- 新規に置く Third Person Controls は `addToPlayersOnStart = false` にする。他のシステムが共有タグで探索しているなら、そのタグを付けない（意図せず拾われる）。
- 別解: カメラを反対側に置いて yaw + 180 にする、または Cinematic Sequence の CineCamera で撮る（[CinematicSequenceDevice](CinematicSequenceDevice.md)。最終フレームの後に通常カメラへ戻るので、最後のカットを延ばす）。
- 正面カメラを毎フレーム置き直すと、サーバー同期の間隔でカクつく。閾値（例: 移動 30 cm / 回転 10 度）を超えたときだけ置き直す。
- 要確認: 固定点カメラの `fieldOfView` は「16:9 のときの水平画角で、画面比が変わっても縦の範囲を保つ」挙動に見えた（21:9 の画面写真から逆算した推定）。「縦の視野角」とする記述とは合わない。傍証: digest の `perspective_camera_component.FieldOfView` は「16:9 基準の水平画角、超ワイドでは Hor+ で広がる」と説明されている（デバイス側の説明ではない）。

### 4. Orbit カメラは「プレイヤーの周りを回る」
- `gameplay_camera_orbit_device` の Verse API は `AddTo` / `RemoveFrom` 系のみ。回転中心を entity にする Verse API は無い（v44.00 時点）。
- 中心を別のアクタにしたい場合は、デバイスのアクタ設定 `focusTargetOverride` を使う（Verse の `@editable` ではなくアクタのプロパティなので、MCP の `ObjectTools.set_properties` で書ける）。
- デバイス 1 台を複数地点で共有すると、最後に同期した位置だけが残る。**地点ごとに 1 台**置く。

### 5. カメラデバイスの FOV は実行時に Verse から変えられない（v44.00 時点。Scene Graph カメラは [SceneGraphCamera](SceneGraphCamera.md) の 7）: FOV 違いのデバイスを並べて付け替える
- 例: FOV を段階的に変えたデバイスを複数台並べ、入力で `Old.RemoveFrom(Player)` → `New.AddTo(Player)`。
- テスト用の機能は `@editable Enabled:logic = false` を既定にして残す。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。ボタンを押したプレイヤーのカメラを付け替える
camera_switch_device<public> := class(creative_device):
    @editable Button:button_device = button_device{}
    @editable NarrowCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}
    @editable WideCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, NarrowCamera, WideCamera)

    SwitchCamera(Player:player, Old:gameplay_camera_orbit_device, New:gameplay_camera_orbit_device):void =
        Old.RemoveFrom(Player)
        New.AddTo(Player)
```
（型チェック済み・v44.00）

### 6. Orbit デバイスの細部（v43.10）
- **`FocusTargetOverride` はアクタだけ**（v43.10 時点で Scene Graph の entity は指定できない。片側だけ確認（v43.10 エディタ））。フォーカス先をデバイス自身にしてデバイスを毎フレーム動かしても、画面は動き始めた場所のままだった（片側だけ確認（v43.10 実機））。代わりに「スタシスで止めて隠したキャラクターを毎フレーム移す」形は追従したが、がたついた。未検証: 的のプロップを置いて毎フレーム寄せ、ブームの当たり判定をオフにする形（ブームの当たり判定がオンだとプレイヤー側へ引かれる、というコミュニティの報告がある）。
- **左右の回転制限（`ClampHorizontalMode`）が DeviceRelative のとき、± の範囲はデバイス自身の yaw が中心**になる。注視先が 180 度の方向なのにデバイスが 0 度を向いていると、注視先を向けず逆へ押し戻される。注視先とデバイスの位置から必要な yaw を計算し、アクタの回転を合わせる。PlayerRelative なら向きは関係ない（未検証: 設定値と向きは MCP で確認、見え方は実機未確認）。
- **「撃破時に削除」が True だと、リスポーンでカメラだけ外れる**。コードは付けたつもりのまま付け直さないので、コードで付け外しを管理するカメラは False にする（未検証: True だったことと False への変更・保存は MCP で確認（v43.10）。外れる経路はコードの読みからで、変更後の見え方は実機未確認）。
- デバイスをプールして貸し借りするときは、返すときに「今の借り手が自分か」を確かめる。ラウンド終了で全部返した後、元の人が降りたときに、同じ枠を借り直した別の人のカメラを外すことがありうる（未検証: ビルドまでしか確かめていない。コンパイルが通ることだけ確認し、実行は見ていない。v43.10）。

### 7. Orbit デバイスで prop（乗り物・ドローン）を追わせる（片側だけ確認（v43.10 実機））
- Verse の API は `AddTo(agent)` / `RemoveFrom` だけで、追う対象はアクタ設定の「フォーカスターゲットの上書き」（1 つ）。プレイヤーごとに別の prop を追わせるなら、「置いた prop 1 個＋カメラ 1 台」の組を人数分置く。
- 上書きに prop を入れても、「起動時にフォーカスターゲットを注視」がオフだと prop を見ない。オンにすると追った。
- `FocusOnTarget` などの関数はデバイスのイベント配線（エディタ）専用で、Verse からは呼べない（v44.00 時点）。
- 構成例: 固定カメラ（優先度 0）を全員に付けておき、プレイ中だけ Orbit（優先度 10）を重ねる。
- ブームの当たり判定の種類を「透過」にすると、カメラとキャラの間に入った**当たり判定のある地面まで半透明**になった。ブームの当たり判定の太さ（CollisionSize）を十分に大きくして解決した（エディタで変更）。地面の prop だけ Camera チャンネルを Ignore にする手もある。デバイスの設定は MCP の `CreativeDeviceTools.CreativeDeviceSubsystem.ListClassicDeviceOptions`（v43.x では `DeviceToolset.ListClassicDeviceOptions`）で読める（値はエディタの表示言語のラベル）。

### 8. 全員に付けた基本カメラが他のカメラを上書きする（片側だけ確認（v43.10 実機のログ））
- 全員に FOV 固定の基本カメラ（優先度は最低）を付ける仕組みが、固定カメラ（プレビュー・固定視点）を覆っていた。場面専用の肩越しカメラを入れるときは、次を決めておく。(1) 基本カメラを一時的に外す API（人ごとの `SuspendFor` / `ResumeFor`）を用意する。(2) 優先度は「基本カメラ < 肩越し < 寄り」の順に段階を決める。(3) 外した後は標準の素手カメラ（キャラ中央・遠め）になるので、肩越しカメラが別に要る。Scene Graph カメラとカメラデバイスを併用すると、Scene Graph が優先する。
- 実機でカメラが期待どおり効かないときは、まず「FOV 固定の基本カメラが上書きしていないか」「優先度の取り決め」を確認する。

### 9. 共有のカメラ制御デバイスは付けた回数を数えない: 人ごとの参照カウントを持つ持ち主を作る（未検証: 実機は未確認）
- Third Person Controls（1 台）を 2 つの機能が同じ 1 台として使い、片方の `RemoveFrom` でもう片方の分が外れた。デバイスは付けた回数を数えず、他の機能の分を残して自分の分だけ外す仕組みは v44.00 時点では無い（`RemoveFromAll` は全員の分を外すだけ。digest の宣言）。人ごとに Acquire / Release / ForceRelease を数える持ち主を作り、全 System がそれ経由で付け外しする（[MenuInputMapping](MenuInputMapping.md) の参照カウントと同じ形）。
- ほかの食い違い: リスポーンでカメラデバイスが外れると、「記録は一人称・画面は三人称」になる。リスポーンの通知（自作のイベントなど）で記録も戻す。切り替え用のカメラ制御は終了処理が無いと、途中停止で固定カメラが残る。専用の Orbit Camera は 1 台を付け外しするだけにし、タグで探して見つからなければ通常カメラのまま動かす（フェイルセーフ）。

### 10. 借り物のカメラは元の用途の設定を引き継ぐ（片側だけ確認（v43.10 実機））
- 旧方式用に作った Orbit Camera の「プレイヤーを隠す」（`HidePlayerCharacter`）がオンのまま、別方式で借用したため、プレイヤーの姿が消えた。流用時は、元の用途専用の設定を洗い直す（最終的にはカメラごと削除して標準の三人称へ戻した）。

### 11. 追従カメラ・追従アニメのガクつきは、サーバー側が正常でもクライアントへの送達段が原因になりうる（未検証: 原因の特定に至らず）
- 追従カメラのガクつきは、サーバー側が正常でもクライアントへの送達段が原因になりうる（原因は特定できていない）。`animation_controller`（キーフレーム）は `creative_prop` 専用で、それ以外のオブジェクトには使えない。「サーバーが毎フレーム TeleportTo」はなめらかさの記録が無い。
- 追従は、サーバー側の毎フレーム移動より、プラットフォーム側の仕組み（グラインドレールなど）に任せた方が滑らかかもしれない（未検証）。

## アンチパターン
- カメラ付与 → テレポートの順で処理する。
- Orbit デバイス 1 台を複数の固定視点で使い回す。
- 公開する島で `@experimental` のカメラ部品（v44.00 時点では `fort_field_of_view_camera_modifier`）を本番経路にする。

## 関連
- [SceneGraphCamera](SceneGraphCamera.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [MenuInputMapping](MenuInputMapping.md)
- [04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md)
