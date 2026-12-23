# カメラデバイスでの演出（固定点・Orbit・Third Person Controls）

> 要約: カメラを切り替えると後ろ姿になる、元の位置から追いかけて見える、片方の機能を外すと他のカメラまで外れる、という場合のカメラデバイスの使い方です。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## どのカメラを使うか

v44.00で、Scene Graphのカメラ（camera_component一式と部品モディファイア）が正式版になって、公開する島でも使えるようになりました。そのためカメラデバイスは、「必須の代替」から「選択肢の1つ」になっています。選び方は[04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md)、Scene GraphカメラのAPIは[SceneGraphCamera](SceneGraphCamera.md)を見てください。

デバイス版はFOVや回転中心など、Verseから変えられる項目が少なめです。ただ、エディタの設定だけで組めて、すでに動いている島はそのまま使えます。

Third Person Controls / Side Scroller Controlsデバイスは、Scene Graphカメラを使うときにも役立ちます。「キャラクターの向きとインタラクト距離がFortniteカメラ基準のまま」という制限を避けられます。

## やり方

### 1. Scene Graph版とデバイス版をenumで切り替えられる形にしておく

固定点（`gameplay_camera_fixed_point_device`）・Orbit（`gameplay_camera_orbit_device`）・`cinematic_sequence_device`のデバイスとScene Graph版は、切り替えられるようにしておくのがオススメです。`camera_mode := enum{Device, Component}`のような形にすると、片方に不具合が出たときに戻せます。v44.00では、Component側も公開できます。

注意点は、gameplay_camera_deviceがabstractで、`@editable`の型にできないことです。固定点やOrbitなど、具象型ごとに`@editable`を用意してください。

Component側へ移す場合は、先に確かめておきたい点があります。v44.00で消えたdampenモディファイアとFar clippingを使っていないか。それから、experimentalのまま残った`fort_field_of_view_camera_modifier`を使っていないか、です（[SceneGraphCamera](SceneGraphCamera.md)）。

### 2. 付与・解除の順序

カメラを切り替えるときは、「前のカメラを`RemoveFrom` → プレイヤーを立ち位置へテレポート → 次のカメラを`AddTo`」の順にします。**テレポートはカメラの付与より必ず先**にしてください。後にすると、カメラが元の位置から追いかけて見えます。

カメラの解除は、終了処理の1か所にまとめておくと、途中退出やラウンド終了で取り残しません。途中参加の人にも付けるなら、PlayerAddedEventで付けてあげましょう。

### 付与の順序を守るサンプル（途中参加者にも付ける）

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。ゾーンに入ったプレイヤーを固定視点の位置へ移す
camera_spot_device<public> := class(creative_device):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}
    @editable
    StandPoint:creative_prop = creative_prop{}
    @editable
    DefaultCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}
    @editable
    SpotCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        EnterSubscription := Zone.AgentEntersEvent.Subscribe(OnEntered)
        ExitSubscription := Zone.AgentExitsEvent.Subscribe(OnExited)
        JoinSubscription := Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
        defer:
            EnterSubscription.Cancel()
            ExitSubscription.Cancel()
            JoinSubscription.Cancel()
        # すでにいるプレイヤーと、あとから参加するプレイヤーの両方に付ける
        for (Player : Playspace.GetPlayers()):
            DefaultCamera.AddTo(Player)
        Sleep(Inf)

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

ゾーンの出入りで付け替える形です。入るときだけテレポートして、出るときは付け替えだけにしたいので、MoveToStandで分けています。

### 3. 固定点カメラは体をカメラの向きへ引っ張る: Third Person Controlsで向きを固定する

固定点カメラを付けると、キャラクターがカメラと同じ向きを向きます。正面から撮りたいのに、後ろ姿になってしまうわけです。

そこで`gameplay_controls_third_person_device`も一緒に`AddTo`して、`facingDirection = Fixed`と`fixedFacingAngle`で体の向きを決めます。範囲の出入りで付け外ししてください。

新しく置くThird Person Controlsは、`addToPlayersOnStart = false`にします。ほかのシステムが共有タグで探している場合は、そのタグを付けないでください。意図せず拾われてしまいます。

別の方法として、カメラを反対側に置いてyawを+180するか、Cinematic SequenceのCineCameraで撮る手もあります（[CinematicSequenceDevice](CinematicSequenceDevice.md)）。CineCameraは最後のフレームの後で通常カメラに戻るので、最後のカットを長めにします。

正面カメラを毎フレーム置き直すと、サーバー同期の間隔でカクつきます。閾値（例: 移動30 cm / 回転10度）を超えたときだけ置き直しましょう。

また、固定点カメラのfieldOfViewは、「16:9のときの水平画角で、画面比が変わっても縦の範囲を保つ」ように見えました。21:9の画面写真から逆算した推定なので、要確認です。「縦の視野角」と書かれた説明とは合いません。digestの`perspective_camera_component.FieldOfView`は「16:9基準の水平画角、超ワイドではHor+で広がる」となっていますが、こちらはデバイスの説明ではありません。

### 4. Orbitカメラは「プレイヤーの周りを回る」

gameplay_camera_orbit_deviceのVerse APIは、`AddTo` / `RemoveFrom`系だけです。回転の中心をentityにするAPIはありません（v44.00時点）。

中心を別のアクタにしたい場合は、デバイスのアクタ設定focusTargetOverrideを使います。Verseの`@editable`ではなくアクタのプロパティなので、MCPの`ObjectTools.set_properties`で書けます。

デバイス1台を複数の地点で使い回すと、最後に同期した位置だけが残ります。**地点ごとに1台**置いてください。

### 5. カメラデバイスのFOVは実行時にVerseから変えられない

v44.00時点では、カメラデバイスのFOVは実行時にVerseから変えられません（Scene Graphカメラは[SceneGraphCamera](SceneGraphCamera.md)の7です）。なので、FOVを段階的に変えたデバイスを何台か並べて、入力で`Old.RemoveFrom(Player)` → `New.AddTo(Player)`します。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。ボタンを押したプレイヤーのカメラを付け替える
camera_switch_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    NarrowCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}
    @editable
    WideCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, NarrowCamera, WideCamera)

    SwitchCamera(Player:player, Old:gameplay_camera_orbit_device, New:gameplay_camera_orbit_device):void =
        Old.RemoveFrom(Player)
        New.AddTo(Player)
```

テスト用の機能は、`@editable Enabled:logic = false`を既定にして残しておきます。

### 6. Orbitデバイスの細部

**FocusTargetOverrideに指定できるのはアクタだけ**で、Scene Graphのentityは指定できません（v43.10時点）。フォーカス先をデバイス自身にして毎フレーム動かしても、画面は動き始めた場所のままでした。

代わりに、スタシスで止めて隠したキャラクターを毎フレーム移す形は追従しましたが、がたつきました。的の小道具を置いて毎フレーム寄せ、ブームの当たり判定をオフにする形もありますが、こちらは試していません。ブームの当たり判定がオンだとプレイヤー側へ引かれる、というコミュニティの報告があります。

左右の回転制限（ClampHorizontalMode）がDeviceRelativeの場合は、**±の範囲の中心がデバイス自身のyaw**になります。注視先が180度の方向なのにデバイスが0度を向いていると、注視先を向けず、逆へ押し戻されます。注視先とデバイスの位置から必要なyawを計算して、アクタの回転を合わせてください。PlayerRelativeなら向きは関係ありません。見え方は実機ではまだ確認していません。

「撃破時に削除」がTrueだと、リスポーンでカメラだけ外れます。コード側は付けたつもりのままなので、コードで付け外しを管理するカメラはFalseにしてください。これも、変更後の見え方は実機で確認していません。

デバイスをプールして貸し借りする場合は、返すときに「今の借り手が自分か」を確かめましょう。ラウンド終了で全部返した後、元の人が降りたときに、同じ枠を借り直した別の人のカメラを外すかもしれません。ここはコンパイルが通ることまでしか確かめていません。

### 7. Orbitデバイスでprop（乗り物・ドローン）を追わせる

Verseから呼べるのは`AddTo(agent)`と`RemoveFrom`だけで、追う対象はアクタ設定の「フォーカスターゲットの上書き」1つです。プレイヤーごとに別の小道具を追わせるなら、「置いた小道具1個＋カメラ1台」の組を人数分置いてください。

上書きに小道具を入れても、「起動時にフォーカスターゲットを注視」がオフだと見てくれません。オンにすると追いました。なお、FocusOnTargetなどの関数はデバイスのイベント配線（エディタ）専用で、Verseからは呼べません（v44.00時点）。

構成の例としては、固定カメラ（優先度0）を全員に付けておき、プレイ中だけOrbit（優先度10）を重ねます。

ブームの当たり判定の種類を「透過」にしたら、カメラとキャラの間に入った**当たり判定のある地面まで半透明**になりました。当たり判定の太さ（CollisionSize）を十分大きくすると直りました。地面の小道具だけCameraチャンネルをIgnoreにする手もあります。

デバイスの設定は、MCPの`CreativeDeviceTools.CreativeDeviceSubsystem.ListClassicDeviceOptions`で読めます（v43.xでは`DeviceToolset.ListClassicDeviceOptions`）。値はエディタの表示言語のラベルです。

### 8. 全員に付けた基本カメラが他のカメラを上書きする

全員にFOV固定の基本カメラ（優先度は最低）を付ける仕組みが、プレビューや固定視点の固定カメラを覆っていたことがあります。場面専用の肩越しカメラを入れる場合は、次を決めておきましょう。

1. 基本カメラを一時的に外すAPI（人ごとの`SuspendFor` / `ResumeFor`）を用意します。
2. 優先度は「基本カメラ < 肩越し < 寄り」の順に段階を決めます。
3. 外した後は標準の素手カメラ（キャラ中央・遠め）になるので、肩越しカメラを別に用意します。

ちなみに、Scene Graphカメラとカメラデバイスを併用すると、Scene Graphが優先します。カメラが期待どおりに効かないときは、まず基本カメラの上書きと優先度の決め方を確認してください。

### 9. 共有のカメラ制御デバイスは付けた回数を数えない: 人ごとの参照カウントを持つ持ち主を作る

Third Person Controls1台を2つの機能で使うと、片方の`RemoveFrom`でもう片方の分まで外れました。デバイスは付けた回数を数えません。v44.00時点では自分の分だけを外す仕組みがなく、`RemoveFromAll`は全員の分を外すだけです（digestの宣言）。

そこで、人ごとに`Acquire` / `Release` / `ForceRelease`を数える持ち主を作り、全Systemがそれ経由で付け外ししましょう（[MenuInputMapping](MenuInputMapping.md)の参照カウントと同じ形です）。

ほかにも食い違いがあります。リスポーンでカメラデバイスが外れると、「記録は一人称なのに画面は三人称」になるので、リスポーンの通知で記録も戻してください。切り替え用のカメラ制御は、終了処理が無いと途中停止で固定カメラが残ります。専用のOrbit Cameraは1台を付け外しするだけにして、タグで見つからなければ通常カメラのまま動かします。

### 10. 借り物のカメラは元の用途の設定を引き継ぐ

旧方式用のOrbit Cameraを別の方式で借りたら、「プレイヤーを隠す」（HidePlayerCharacter）がオンのままで、プレイヤーの姿が消えました。流用するときは、元の用途だけの設定を洗い直してください。この件は、最後にはカメラごと削除して、標準の三人称に戻しました。

### 11. 追従カメラ・追従アニメのガクつきは、サーバー側が正常でもクライアントへの送達段が原因になりうる

追従カメラがガクつくときは、サーバー側が正常でも、クライアントへ届ける段が原因かもしれません。ただ、原因は特定できていません。

animation_controller（キーフレーム）はcreative_prop専用で、ほかのオブジェクトには使えません。「サーバーが毎フレームTeleportTo」は、なめらかさの記録がありません。サーバー側で毎フレーム動かすより、グラインドレールのようなプラットフォーム側の仕組みに任せた方が滑らかかもしれません。

### 12. 向き・移動の制限・正投影の設定

この節は2024年の公開情報で、まだ確かめていません。

Third Person Controlsの向きは、「移動」なら移動入力の方向、「ツインスティック」ならマウスの方向、「固定」ならワールドの決まった方向（デバイスの矢印）を向きます（固定の使い方は節3です）。

Side Scroller Controlsの「動きの制限」は、オンにするとデバイスの矢印の方向とその逆にしか動けません。ほかの方向へ力を受けても外れません。オフだと視点が固定されるだけで、前後左右に動けます。横スクロールのアクションは、これに固定点か固定角度のカメラを組み合わせます。

遠近なしの正投影は、固定点・固定角度カメラデバイスの「投影モード」で選べます。

## やってしまいがちなこと

カメラを付与した後にテレポートすると、元の位置から追いかけて見えます。Orbitデバイス1台を複数の固定視点で使い回すのも避けてください。

それから、公開する島では`@experimental`のカメラ部品（v44.00時点では`fort_field_of_view_camera_modifier`）を本番の経路にしないでください。

## 確認したこと
- 片側だけ確認: ページ全体は、実機とビルドでの記録です。
- 片側だけ確認（v43.10）: 6のFocusTargetOverrideの話（entityを指定できないことはエディタ、デバイスを動かしても画面が変わらないことは実機）。
- 片側だけ確認（v43.10実機）: 7、10。
- 片側だけ確認（v43.10実機のログ）: 8。
- 未検証: 6の小道具を寄せる形、ClampHorizontalModeの見え方、「撃破時に削除」の影響（設定はMCPで確認、v43.10）、借り手の確認（ビルドのみ、v43.10）。
- 未検証: 9（実機は未確認）。
- 未検証: 11（原因の特定に至っていません）。
- 未検証: 12（2024年の公開情報）。
- 要確認: 3のfieldOfViewの挙動。
- digestの宣言とv44.00のリリースノートによる内容: Scene Graphカメラが公開する島で使えること（実際の公開での検証は未確認）。

## 関連
- [SceneGraphCamera](SceneGraphCamera.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [MenuInputMapping](MenuInputMapping.md)
- [04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md)
