# Scene Graph カメラ（camera_director / perspective_camera / モディファイア）

> 要約: Scene Graph のカメラ component で視点を切り替える・追従させるときの要点。v44.00 でカメラ一式とモディファイアが正式版（公開できる）になった一方、dampen モディファイアと Far clipping が消え、プレイヤーの向き・インタラクト距離は Fortnite カメラ基準のまま、という制限がある。`AddCamera` の戻り値の保持、ディレクターの `CameraModifiers` の落とし穴、FOV（ラジアン）も扱う。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言・リリースノート）と、片側だけ確認（節5・6 は v43.00 実機の観察）・ビルドで確認（節1 のサンプル）の組み合わせ。項目ごとに印を付けた

## 問題 / 背景
- v44.00 で `camera_component` / `perspective_camera_component` / `orthographic_camera_component` / `physical_camera_component` / `camera_director_component` / `camera_modifier(_stack)` / blend 類、`/Fortnite.com/SceneGraphCameras` の `fort_*_camera_modifier` から `@experimental` が外れた（digest（v44.00））。v44.00 のリリースノートでは「正式版で、島を公開できる」と告知されている。実際に公開検証を通るかは未検証。
- ただし `fort_field_of_view_camera_modifier`（v44.00 で追加）は `@experimental` のままで、使うと公開できない（digest（v44.00）・リリースノート（v44.00））。
- `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` は削除された（ビルドで確認（v44.00）: Unknown identifier）。v44.00 時点では同じ役目の代わりは digest に無い（リリースノートでは「いずれ戻るかも」と書かれている）。
- Scene Graph カメラで見せている間も、**プレイヤーの向きとインタラクトできる距離は Fortnite のカメラ基準のまま**（リリースノート（v44.00）の既知の制限）。

## 解決策

### 1. カメラの追加は camera_director の AddCamera、戻り値の cancelable をプレイヤー別に保持
- 公式 API は `camera_director_component.AddCamera(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable`（digest（v44.00））。優先度が最も高いカメラが有効になる。カメラが entity に付いていない、entity がシーンに無い、ディレクターが自分自身を（間接的に）含むことになる、のどれかで失敗するので `[]` で呼ぶ。
- 戻り値の `cancelable` を `[player]cancelable`（または `[entity]cancelable`）で保持し、切替・退出時に `Cancel()`。実行時に作ったカメラ entity は `RemoveFromParent` も行う。
- ディレクターの取得: プレイヤーの `camera_director_component` はキャラクター entity ではなく agent（プレイヤーも entity）の子孫にある。`Agent.FindDescendantComponents(camera_director_component)` の最初の 1 つを使う。v44.00 時点では `GetCameraDirector` という公式 API は無いので、下のような拡張関数を自前で書く。
- カメラ本体は子 entity の `camera_component` 派生（perspective / orthographic / physical を付け替え可能）。
- `camera_director_component` も `camera_component` なので、ディレクターは入れ子にできる。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 自前のヘルパー（公式 API ではない）
(Agent:agent).GetCameraDirector()<decides><transacts>:camera_director_component =
    first:
        Director : Agent.FindDescendantComponents(camera_director_component)

camera_switcher := class:
    var Handles:[player]cancelable = map{}

    PushCamera(Player:player, Camera:camera_component, Priority:int):void =
        PopCamera(Player)
        if:
            Director := Player.GetCameraDirector[]
            Handle := Director.AddCamera[Camera, Priority]   # int は rational として渡せる
            set Handles[Player] = Handle

    PopCamera(Player:player):void =
        if (Handle := Handles[Player]):
            Handle.Cancel()
            # map にはキー削除の組み込みが（v44.00 時点で）無いので、残す分だけで作り直す
            var Remaining:[player]cancelable = map{}
            for (Key -> Value : Handles, Key <> Player):
                Kept := option{set Remaining[Key] = Value}
            set Handles = Remaining
```
- v42 までのコードには `AddCamera[Camera, GlobalModifierPosition]` と**優先度にモディファイア位置の定数を渡している例**がある。v43 以降は定数が無いので 3506 Unknown identifier（ビルドで確認（v43.00））。整数の優先度を明示して渡す。

#### 配置済みのカメラを使う場合（成否を logic で返す）
- レベルに置いたカメラ entity（`camera_component` 付き）を切り替えて見せる形。上の `PushCamera` は `if` が失敗すると何も起きず、呼んだ側が分からない。成否を `logic` で返せば、呼んだ側で分岐できる。呼ぶのは切り替えのイベントのハンドラなどで、`Show` の戻り値が `false` ならカメラは切り替わっていない。
- 実行時にカメラ entity を作る場合は、節 6 の順（`AddEntities` → `Sleep(0.0)` → `AddModifier` → `AddCamera`）で、同じ `Handles` の持ち方を使う。実行時に作る完全なサンプルは付けていない（モディファイアの種類と順序が場面で変わり、型チェックで確かめられる範囲を超えるため）。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 自前のヘルパー（公式 API ではない）
(Agent:agent).GetCameraDirector()<decides><transacts>:camera_director_component =
    first:
        Director : Agent.FindDescendantComponents(camera_director_component)

# 配置済みのカメラを、プレイヤーに切り替えて見せる component。成否は logic で返す
placed_camera_component<public> := class<final_super>(component):
    @editable
    CameraPriority<public>:int = 10

    var Handles:[player]cancelable = map{}

    # 呼ぶ側: 切り替えのイベントのハンドラなど。false なら何も起きていない
    # （カメラが entity に付いていない / シーンに無い / ディレクターが自分を含む のどれか、
    #   またはプレイヤーのディレクターが取れなかった）
    Show<public>(Player:player):logic =
        Hide(Player)
        if:
            Camera := Entity.GetComponent[camera_component]
            Director := Player.GetCameraDirector[]
            Handle := Director.AddCamera[Camera, CameraPriority]
            set Handles[Player] = Handle
        then:
            return true
        false

    Hide<public>(Player:player):void =
        if (Handle := Handles[Player]):
            Handle.Cancel()
            var Remaining:[player]cancelable = map{}
            for (Key -> Value : Handles, Key <> Player):
                Kept := option{set Remaining[Key] = Value}
            set Handles = Remaining

    OnEndSimulation<override>():void =
        for (Handle : Handles):
            Handle.Cancel()
        (super:)OnEndSimulation()
```

### 2. ディレクター自身の CameraModifiers は映すカメラに効かない → Post / Presentation に積む
- ディレクターが `camera_component` から受け継いだ `CameraModifiers` は、**ディレクターに足したカメラには掛からない**（digest（v44.00）の説明・リリースノート（v44.00））。入れ子のディレクターがカメラを持っていないときに見せるカメラを決めるだけで、プレイヤー自身のディレクター（入れ子でない）ではカメラが無いと Fortnite のカメラに戻るので、まったく効かない。
- ディレクターが映すすべてのカメラに掛けたいモディファイアは `PostCameraModifiers` か `PresentationCameraModifiers` に積む。個々のカメラだけに掛けるなら、そのカメラの `CameraModifiers`（Main レイヤー）に積む。
- レイヤーの使い分け（digest の説明）: Pre = 全カメラ共通の既定値 / Main = 有効カメラ + その `CameraModifiers` / Post = カメラ間ブレンド後の最終ゲームプレイ状態（衝突判定・反動など、ブレンド中に二重に掛けたくないもの） / Presentation = 見た目だけ（カメラシェイク等。照準や移動方向に影響させたくないもの）。入れ子のときは各レイヤーを外側のディレクターから順に評価する。
- `modifier_stack.AddModifier(Modifier:modifier(t))<transacts>:cancelable` は引数 1 つで、スタックの末尾に足す（v43.10 から。位置の引数と `FirstPosition` / `LastPosition` は v44.00 時点の digest に無い）。

```verse
# 断片
# 全カメラに掛けたい見た目だけのモディファイア（例: シェイク）は Presentation に
# Director は節 1 の GetCameraDirector で取る。ShakeModifier は節 3 の方法で自作した modifier(camera_state)
Handle := Director.PresentationCameraModifiers.AddModifier(ShakeModifier)
# 外すときは Handle.Cancel()
```

### 3. 自作モディファイア: Evaluate を override できないサブクラスは modifier(camera_state) を実装
- `camera_modifier` は `modifier(camera_state)` を実装したクラスで、`Evaluate(InValue:camera_state)<reads>:camera_state` を override する。
- `fort_*_camera_modifier` のように `Evaluate` を override できない（`<native>` の）クラスを派生させて振る舞いを変えたいときは、そのクラスを派生させるのではなく、`modifier(camera_state)` を自分で実装したクラスを作る（リリースノート（v44.00））。
- `camera_state` を少しだけ変えた値は `CloneCameraState` / `CloneCameraBody` / `CloneCameraLens` で複製してから作る。

### 4. 部品モディファイアで追従・構図を組む（v44.00 で正式版）
- 正式版（`@experimental` なし。digest（v44.00））: `fort_attach_to_entity_camera_modifier`（`TargetEntity`、`ShouldFollowTranslation` / `ShouldFollowOrientation`）、`fort_boom_arm_camera_modifier`（入力で yaw / pitch を回す、`BoomOffset`）、`fort_offset_camera_modifier`（`TranslationOffset` / `RotationOffset`、`OffsetSpace` = Camera / Pivot / Global）、`fort_collision_push_camera_modifier`（壁から押し出す、`IgnoreEntities(AndDescendants)`）、`fort_set_translation_camera_modifier` / `fort_set_rotation_camera_modifier`（グローバルの値で置き換え）、`fort_panning_framing_camera_modifier` / `fort_dolly_framing_camera_modifier`（`TargetEntities:[entity]float` を画面の決まった位置に収める）。
- `experimental`: `fort_field_of_view_camera_modifier`（`FieldOfView` はラジアン、16:9 基準、1〜179 度に丸める。digest（v44.00））。公開する島では使わず、カメラ側の `perspective_camera_component.FieldOfView` で決める。
- 削除: dampen rotation / translation（ビルドで確認（v44.00））。補間が欲しいときは boom arm / collision push の `*InterpolationSettings`（critical damper など）を使う。未検証: これで dampen の代わりになるか（見た目の確認はしていない）。
- 典型的な三人称の組み方（未検証: 実機の見た目は確認していない）: attach to entity（対象）→ boom arm（回転と腕の長さ）→ offset（肩越しなど）→ collision push（壁抜け防止、Post レイヤーに置く手もある）。
- v43.10 から `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` / `fort_fixed_angle_camera_modifier` は `<epic_internal>`（エラー 3593）になり使えない。v44.00 の公開 digest にも無い。

### 5. 追従は「閾値を超えたときだけ」置き直す（手動でカメラ entity を動かす場合）
- サーバーで毎フレーム Transform を置き直すと、サーバー更新間隔でカクつく。
- 移動量・回転量が閾値（例: 移動 30cm / 回転 10°）を超えたときだけ置き直す。
- 角度差は角度の引き算ではなく、向きベクトルの内積（Cos）で比較して ±180° の回り込みを避ける。
- v43.00 では、別の entity を中心にしたモディファイアが効かず、「カメラの entity をサーバーで毎フレーム対象の後ろへ動かす」手動方式だけが効いた（追従・向き・高さの変更・解除まで片側だけ確認（v43.00、実機のみ。「別の entity を中心にしたモディファイアが効かなかった」側も同じ実機での観察））。未検証: v44.00 の attach to entity + boom arm で別の entity を追えるか。
- 見る人のカメラの対象を別の entity にするときは、追う側にカメラを付けるのではなく「見る人のカメラの対象を差し替える」形にする（見る人の入力・HUD はそのまま）。

### 6. 実行時に作ったカメラにモディファイアを積むときの罠（片側だけ確認（v43.00、独自の物理で動く体を追うカメラ、当時は Orbit）。v44.00 では未検証）
- **カメラの entity をシーンに入れてから積む**。シーンに入れる前に積んだものは効かず、カメラは追う entity の位置（足元）に残って一人称になった。シーンに入れ（`AddEntities`）、`OnSimulate` の `Sleep(0.0)` の後に `AddModifier` → `AddCamera` の順にすると効いた。`AddCamera` もシーンに無い entity のカメラでは失敗する（digest（v44.00））。
- **衝突をオンにすると、接地中だけ一人称になった**。`EnableCollision := false` で直った。何に当たっているかは未確認。未検証: Fortnite のキャラクター以外を追うときの当たり判定の起点。
- **回る中心は足元に置かない**。体の根（足元）は接地中に床へわずかにめり込むことがある。体の子に「足元から N cm 上」の entity を作って `TargetEntity` にする。
- `camera_component` の entity の Transform は、モディファイアで動いた後の「写す位置」を表さない。写る位置はクライアントの画面で確かめる。
- 診断のこつ: 一人称に見えるときは、まず「どのカメラが効いているか」を切り分ける。持ち主の Fortnite キャラクター（止めて隠したもの）の標準カメラが効いていると、何も写っていない一人称に見える。

### 7. FOV・クリップ面・物理カメラ（digest（v44.00））
- `perspective_camera_component.FieldOfView` は**ラジアン**（16:9 基準の水平画角。超ワイド画面では Hor+ で広がる）。既定値は 1.570796（= π/2）だった（片側だけ確認（v43.12）: 既定値を 1 回読んだだけ）。度 → ラジアンは `Deg * PiFloat / 180.0`。
- `camera_component.NearClippingPlaneDistance` は `var ...:?float`（`@editable`）。`false` なら既定の設定を使う。`camera_state.NearClippingPlaneDistance` も `?float`。
- Far clipping（`FarClippingPlaneDistance`）は v44.00 時点では無い（digest で削除、リリースノートでも削除）。
- 物理カメラ: `camera_body.ISO` / `ShutterSpeed`（秒）は `camera_state.PhysicalCameraWeight` が 0.5 を超えるときだけ露出に効く。`camera_lens.FocusDistance:?float`（cm。未設定なら被写界深度なし）。

```verse
# 断片
# FOV と近いクリップ面（例）
set Camera.FieldOfView = 90.0 * PiFloat / 180.0
set Camera.NearClippingPlaneDistance = option{10.0}
```

### 8. プレイヤーの向き・インタラクト距離は Fortnite カメラ基準（リリースノート（v44.00）の既知の制限）
- Scene Graph カメラで見せていても、キャラクターが向く方向とインタラクトできる距離は、裏にある Fortnite のカメラで決まる。見下ろし・横スクロールなどで操作がずれる。
- 回避策（リリースノート）: **Third Person Controls デバイス** か **Side Scroller Controls デバイス** を置いて、Fortnite 側のカメラ・操作を見せ方に近い形にしておく。未検証: どの設定の組み合わせで十分かは実機で確認していない。
- v43.00 では「Scene Graph カメラ使用中はインタラクトしにくい（三人称の仕掛けを足すと回避）」という不具合として観察されていた。同じ原因とみられる。

### 9. 公開と experimental の扱い
- v44.00 では、カメラ component・部品モディファイア・modifier stack を使った島を公開できる、とリリースノート（v44.00）で告知されている。未検証: 実際の公開検証を通るかは確認していない。
- `fort_field_of_view_camera_modifier` を含む `@experimental` の型を 1 つでも使うと公開できない。公開前に `@experimental` 宣言と `.verse` を突き合わせて洗い出す。
- 既存の島で、experimental を避けるためにカメラ部品をコメントアウトして退避していた場合（クラス・`@editable`・enum を残して experimental に触れる部分だけ外す方式）、v44.00 では戻せる。ただし dampen モディファイアと Far clipping を使っていた行は戻さず、置き換える。
- 退避の手順（片側だけ確認（v43.12））: 配置済み component が保存時に外れないよう、クラス・`@editable`・enum は消さない。prefab 由来の entity は prefab 本体から消す（インスタンスだけ消しても戻る）。experimental をオフにすると MCP の `RemoveComponent` は該当クラスを「class filter で除外」と拒否するので、editor Python で除去して `ApplyPrefabEdits` → 保存する。

### 版による違い
- v42 まで: FOV は `perspective_camera_component.FieldOfViewDegrees`（度）。モディファイアの位置は `GlobalModifierPosition` / `VisualModifierPosition` の定数で指定し、`AddCamera` の優先度にも渡していた（v43 では 3506）。
- v43.00 まで: `AddModifier(Modifier, Position:rational)` で位置を指定（スタックに `FirstPosition` / `LastPosition`）。orbit / fixed point / fixed angle モディファイアが使えた。
- v43.12 まで: カメラ component とモディファイアは `@experimental` で、使うと島を公開できなかった。`fort_dampen_*` モディファイアと `FarClippingPlaneDistance:float` があり、`NearClippingPlaneDistance` は `float`。v43.00 では公開サーバーで Scene Graph カメラが有効にならない不具合があった（v43.10 で修正されると案内されていた）。

## アンチパターン
- `AddCamera` の戻り値を捨てる（外せなくなる）。
- `GetCameraDirector` を公式 API だと思って呼ぶ（自前の拡張関数が要る）。
- プレイヤーのディレクターの `CameraModifiers` に積んで、映しているカメラに効くと思う（Post / Presentation に積む）。
- 追従カメラを毎フレーム置き直す。
- `FieldOfView` に度の値を入れる。
- 公開する島で `fort_field_of_view_camera_modifier` を使う（v44.00 時点では experimental）。

## 関連
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
