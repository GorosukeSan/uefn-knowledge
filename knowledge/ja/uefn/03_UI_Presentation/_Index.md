# 03 UI と演出 — 目次

UMG・Verse だけの UI・入力、カメラ、アニメ・シーケンサー、音、VFX・マテリアル・ライティング。見た目とロジックの分け方は [PresentationDecoupling](PresentationDecoupling.md) から。

## 設計の考え方
- [PresentationDecoupling](PresentationDecoupling.md) — ロジックと見た目の分離（scene_event で「変わった」を伝える）
- [UIStateSynchronization](UIStateSynchronization.md) — UI とゲーム状態の同期（取りこぼし・同フレームの上書き・複数要因の表示条件）
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md) — プレイヤー単位 Widget の基底設計（表示・待機・自動クローズ）
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md) — 重ね表示と表示切替（メニュー・ダイアログ・割り込み表示）

## UMG（Widget Blueprint）
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md) — UMG の Verse フィールドと View Binding（WBP と Verse のデータ連携）
- [UMGAnimationTrigger](UMGAnimationTrigger.md) — Verse から UMG アニメを再生する（View Binding の Condition）
- [UMGButtonAndImageTechniques](UMGButtonAndImageTechniques.md) — UMG のボタンと画像の見た目（透明ボタン・テクスチャフィット・9 スライス）
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md) — UMG で押せない・ずれる・にじむ原因
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md) — MCP で Widget Blueprint を組む
- [WorldSpaceWidgets](WorldSpaceWidgets.md) — ワールド空間のウィジェット（3D UMG・プレイヤー別表示）

## Verse だけの UI・文言・HUD
- [VerseOnlyUI](VerseOnlyUI.md) — WBP を使わない UI（Verse だけで組む）
- [UITextLocalization](UITextLocalization.md) — UI の文言とローカライズ（message と `<localizes>`）
- [FortniteHUDControl](FortniteHUDControl.md) — Fortnite 標準 HUD の表示制御（fort_hud_controller）
- [MapVerseApi](MapVerseApi.md) — Map Verse API（map_layer でミニマップ・全体マップを差し替える）

## 入力
- [MenuInputMapping](MenuInputMapping.md) — メニュー表示中の入力（Input Mapping の付け外し・押下イベント・使えない入力アクション）
- [GamepadFocusNavigation](GamepadFocusNavigation.md) — ゲームパッドのフォーカスと方向移動
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md) — ActionWidget でキーのアイコンを出す
- [TouchInputUI](TouchInputUI.md) — タッチ端末向けの UI・入力

## カメラ
- [SceneGraphCamera](SceneGraphCamera.md) — Scene Graph カメラ（camera_director / perspective_camera / モディファイア）
- [CameraDevices](CameraDevices.md) — カメラデバイスでの演出（固定点・Orbit・Third Person Controls）
- [CameraShake](CameraShake.md) — カメラシェイク（CameraShakeSource を持つ小道具を出し入れする）

## アニメ・シーケンサー・音
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md) — キャラクターのアニメ再生（play_animation_controller）
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md) — Python でのアニメ生成・リターゲットと Level Sequence のキー編集
- [CinematicSequenceDevice](CinematicSequenceDevice.md) — Cinematic Sequence デバイス（再生対象・途中参加者の同期・プレイヤー別再生）
- [SequencerSessionBehavior](SequencerSessionBehavior.md) — シーケンサー演出がセッションで崩れる原因
- [AudioDevices](AudioDevices.md) — Audio デバイス（プレイヤー別 BGM・効果音・ミキサー）
- [PropMotionPresentation](PropMotionPresentation.md) — 出現・消滅・浮遊の動きの演出

## VFX・マテリアル・画質
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md) — Niagara とキャラクター追従 VFX（User パラメータ・リボン・追従）
- [DepthScanWave](DepthScanWave.md) — 床と壁に沿って走るスキャンの波（深度を読む球の膜）
- [DarknessAndFlashlight](DarknessAndFlashlight.md) — 真っ暗な画面を作り、揺らぐ懐中電灯だけで照らす
- [ScannedEnvironmentMemoryBudgetTechniques](ScannedEnvironmentMemoryBudgetTechniques.md) — スキャン素材の島をメモリ予算内に収める（見本テンプレートの手法）
- [CustomOutfitCosmetics](CustomOutfitCosmetics.md) — 自作の見た目をプレイヤーに着せる（カスタムアウトフィット）
- [MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md) — 撮影した映像から顔と体のアニメーションを作る（MetaHuman Animator）
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md) — Verse からマテリアルのパラメータを書く（アセットリフレクションと MI の具象クラス）
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md) — マテリアルの平面クリップでメッシュを疑似的に切る
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md) — ポストプロセスと画面効果（カメラ切り替えのちらつき・シルエット・パラメータのキー打ち）
- [LightingAndNonLumen](LightingAndNonLumen.md) — ライティング・露出・画質別の出し分け（ノンルーメンと Lumen）
- [MobileRenderingChecklist](MobileRenderingChecklist.md) — モバイルで消える・粗くなる・暗くなる物のチェックリスト
