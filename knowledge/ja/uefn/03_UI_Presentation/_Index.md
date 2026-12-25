# 03 UI と演出 — 目次

UMG・Verse だけの UI・入力、カメラ、アニメ・シーケンサー、音、VFX・マテリアル・ライティング。見た目とロジックの分け方は [ロジックと見た目の分離](PresentationDecoupling.md) から。

## 設計の考え方
- [ロジックと見た目の分離](PresentationDecoupling.md)（scene_event で「変わった」を伝える）
- [UIとゲーム状態の同期](UIStateSynchronization.md)（取りこぼし・同フレームの上書き・複数要因の表示条件）
- [プレイヤー単位Widgetの基底クラス](PlayerWidgetLifecycle.md)（表示・待機・自動クローズ）
- [重ね表示と表示切替](WidgetLayeringAndVisibility.md)（メニュー・ダイアログ・割り込み表示）

## UMG（Widget Blueprint）
- [UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)（WBP と Verse のデータ連携）
- [VerseからUMGアニメを再生する](UMGAnimationTrigger.md)（View Binding の Condition）
- [UMGのボタンと画像の見た目](UMGButtonAndImageTechniques.md)（透明ボタン・テクスチャフィット・9 スライス）
- [UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)
- [MCPでWidget Blueprintを組む](UMGAuthoringViaMCP.md)
- [ワールド空間のウィジェット](WorldSpaceWidgets.md)（3D UMG・プレイヤー別表示）

## Verse だけの UI・文言・HUD
- [WBPを使わないUI](VerseOnlyUI.md)（Verse だけで組む）
- [UIの文言とローカライズ](UITextLocalization.md)（message と `<localizes>`）
- [Fortnite標準HUDの表示制御](FortniteHUDControl.md)（fort_hud_controller）
- [Map Verse API](MapVerseApi.md)（map_layer でミニマップ・全体マップを差し替える）

## 入力
- [メニュー表示中の入力](MenuInputMapping.md)（Input Mapping の付け外し・押下イベント・使えない入力アクション）
- [ゲームパッドのフォーカスと方向移動](GamepadFocusNavigation.md)
- [ActionWidgetでキーのアイコンを出す](ActionWidgetKeyIcons.md)
- [タッチ端末向けのUI・入力](TouchInputUI.md)

## カメラ
- [Scene Graphカメラ](SceneGraphCamera.md)（camera_director / perspective_camera / モディファイア）
- [カメラデバイスでの演出](CameraDevices.md)（固定点・Orbit・Third Person Controls）
- [カメラシェイク](CameraShake.md)（CameraShakeSource を持つ小道具を出し入れする）

## アニメ・シーケンサー・音
- [キャラクターのアニメ再生](CharacterAnimationPlayback.md)（play_animation_controller）
- [Pythonでのアニメ生成・リターゲットとLevel Sequenceのキー編集](AnimationAndSequencerPython.md)
- [Cinematic Sequenceデバイス](CinematicSequenceDevice.md)（再生対象・途中参加者の同期・プレイヤー別再生）
- [シーケンサー演出がセッションで崩れる原因](SequencerSessionBehavior.md)
- [Audioデバイス](AudioDevices.md)（プレイヤー別 BGM・効果音・ミキサー）
- [出現・消滅・浮遊の動きの演出](PropMotionPresentation.md)

## VFX・マテリアル・画質
- [Niagaraとキャラクター追従VFX](NiagaraAndCharacterVFX.md)（User パラメータ・リボン・追従）
- [床と壁に沿って走るスキャンの波](DepthScanWave.md)（深度を読む半透明の球）
- [真っ暗な画面を作り、揺らぐ懐中電灯だけで照らす](DarknessAndFlashlight.md)
- [スキャン素材の島をメモリ予算内に収める](ScannedEnvironmentMemoryBudgetTechniques.md)（見本テンプレートの手法）
- [自作の見た目をプレイヤーに着せる](CustomOutfitCosmetics.md)（カスタムアウトフィット）
- [撮影した映像から顔と体のアニメーションを作る](MetaHumanAnimatorCapture.md)（MetaHuman Animator）
- [Verseからマテリアルのパラメータを書く](MaterialParametersFromVerse.md)（アセットリフレクションと MI の具象クラス）
- [マテリアルの平面クリップでメッシュを疑似的に切る](MeshSlicingWithMaterialClip.md)
- [ポストプロセスと画面効果](PostProcessAndScreenEffects.md)（カメラ切り替えのちらつき・シルエット・パラメータのキー打ち）
- [ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)（ノンルーメンと Lumen）
- [モバイルで消える・粗くなる・暗くなる物のチェックリスト](MobileRenderingChecklist.md)
