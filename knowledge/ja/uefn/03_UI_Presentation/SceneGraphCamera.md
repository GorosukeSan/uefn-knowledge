# Scene Graph カメラ（camera_director / perspective_camera / モディファイア）

> 要約: Scene Graphのカメラで視点を切り替えたり追従させたりしたいのに、カメラが効かない、外せない、操作がずれる、というときの要点をまとめます。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言・リリースノート）と、片側だけ確認（節5・6 は v43.00 実機の観察）・ビルドで確認（節1 のサンプル）の組み合わせ。項目ごとの内訳は「確認したこと」

## 今できることと制限

v44.00では、`camera_component` / `perspective_camera_component` / `orthographic_camera_component` / `physical_camera_component` / `camera_director_component` / `camera_modifier(_stack)` / blend類と、`/Fortnite.com/SceneGraphCameras`の`fort_*_camera_modifier`が正式版になり、`@experimental`が外れて島を公開できるようになりました（digest（v44.00））。ただ、実際に公開検証を通るかはまだ確認していません。

一方で、制限もあります。

- `fort_field_of_view_camera_modifier`は`@experimental`のままで、使うと公開できません（digest（v44.00）・リリースノート（v44.00））
- `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`は削除されて、使うとUnknown identifierになります。同じ役目の代わりはv44.00時点のdigestにありません（リリースノートでは「いずれ戻るかも」とされています）
- Scene Graphカメラで見せている間も、プレイヤーの向きとインタラクトできる距離はFortniteのカメラ基準のままです（リリースノート（v44.00）の既知の制限）

### 1. カメラの追加はcamera_directorのAddCamera、戻り値のcancelableをプレイヤー別に保持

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

カメラを足すのは、`camera_director_component.AddCamera(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable`です（digest（v44.00））。優先度が一番高いカメラが有効になります。

失敗する可能性があるので`[]`で呼びます。失敗するのは、カメラがentityに付いていない、entityがシーンに無い、ディレクターが自分自身を（間接的にでも）含むことになる、のどれかの場合です。

返ってくる`cancelable`は、`[player]cancelable`（または`[entity]cancelable`）で持っておいて、切り替えや退出のときに`Cancel()`してあげます。捨ててしまうと、そのカメラを外せなくなります。実行時に作ったカメラentityは、`RemoveFromParent`も忘れずに呼びましょう。

プレイヤーの`camera_director_component`は、キャラクターentityではなくagent（プレイヤーもentity）の子孫にあります。`Agent.FindDescendantComponents(camera_director_component)`の最初の1つを使います。`GetCameraDirector`という公式APIはv44.00時点では無いので、コードのような拡張関数を自分で書きます。

カメラ本体は子entityに付ける`camera_component`の派生で、perspective / orthographic / physicalを付け替えられます。`camera_director_component`も`camera_component`なので、ディレクターは入れ子にできます。

v42までのコードには、`AddCamera[Camera, GlobalModifierPosition]`のように優先度にモディファイア位置の定数を渡している例があります。v43以降は定数が無く、3506 Unknown identifierになるので、整数の優先度を渡してください。

#### 配置済みのカメラを使う場合（成否をlogicで返す）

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

こちらは、レベルに置いた`camera_component`付きのentityに切り替えて見せる形です。先ほどのPushCameraは`if`が失敗すると何も起きず、呼んだ側からは分かりません。Showは成否を`logic`で返すので、`false`ならカメラは切り替わっていないと判断できます。呼ぶのは、切り替えのイベントのハンドラなどです。

実行時にカメラentityを作る場合は、節6の順（`AddEntities` → `Sleep(0.0)` → `AddModifier` → `AddCamera`）で、`Handles`の持ち方は同じです。モディファイアの種類と順番が場面で変わり、型チェックで確かめきれないので、完全なサンプルは付けていません。

### 2. ディレクター自身のCameraModifiersは映すカメラに効かない → Post / Presentationに積む

ディレクターも`camera_component`なので`CameraModifiers`を持っていますが、これはディレクターに足したカメラには掛かりません（digest（v44.00）の説明・リリースノート（v44.00））。入れ子のディレクターがカメラを持っていないときに、何を見せるかを決めるだけです。プレイヤー自身のディレクターはカメラが無いとFortniteのカメラに戻るので、積んでもまったく効きません。

ディレクターが映すすべてのカメラに掛けたい場合は、`PostCameraModifiers`か`PresentationCameraModifiers`に積みます。1つのカメラだけなら、そのカメラの`CameraModifiers`（Mainレイヤー）です。

```verse
# 断片
# 全カメラに掛けたい見た目だけのモディファイア（例: シェイク）は Presentation に
# Director は節 1 の GetCameraDirector で取る。ShakeModifier は節 3 の方法で自作した modifier(camera_state)
Handle := Director.PresentationCameraModifiers.AddModifier(ShakeModifier)
# 外すときは Handle.Cancel()
```

レイヤーの使い分けは次のとおりです（digestの説明）。入れ子のときは、各レイヤーを外側のディレクターから順に評価します。

| レイヤー | 使いどころ |
|---|---|
| Pre | 全カメラ共通の既定値 |
| Main | 有効カメラと、その`CameraModifiers` |
| Post | カメラ間ブレンド後の最終ゲームプレイ状態。衝突判定や反動など、ブレンド中に二重に掛けたくないもの |
| Presentation | 見た目だけのもの。カメラシェイクのように、照準や移動方向に影響させたくないもの |

`modifier_stack.AddModifier(Modifier:modifier(t))<transacts>:cancelable`は引数が1つで、スタックの末尾に足します。位置の引数と`FirstPosition` / `LastPosition`は、v44.00時点のdigestにありません。

### 3. 自作モディファイア: Evaluateをoverrideできないサブクラスはmodifier(camera_state)を実装

`camera_modifier`は`modifier(camera_state)`を実装したクラスで、`Evaluate(InValue:camera_state)<reads>:camera_state`をオーバーライドして使います。

ただ、`fort_*_camera_modifier`のように、`<native>`で`Evaluate`をオーバーライドできないクラスもあります。その振る舞いを変えたいときは、派生させるのではなく、`modifier(camera_state)`を自分で実装したクラスを作りましょう（リリースノート（v44.00））。

`camera_state`を少しだけ変えた値は、`CloneCameraState` / `CloneCameraBody` / `CloneCameraLens`で複製してから作ります。

### 4. 部品モディファイアで追従・構図を組む（v44.00で正式版）

追従や構図は、部品になっているモディファイアを組み合わせて作れます。次のものは`@experimental`の付かない正式版です（digest（v44.00））。

| モディファイア | できること |
|---|---|
| `fort_attach_to_entity_camera_modifier` | `TargetEntity`に付いていきます（`ShouldFollowTranslation` / `ShouldFollowOrientation`） |
| `fort_boom_arm_camera_modifier` | 入力でyaw / pitchを回します（`BoomOffset`） |
| `fort_offset_camera_modifier` | `TranslationOffset` / `RotationOffset`でずらします。`OffsetSpace`はCamera / Pivot / Globalです |
| `fort_collision_push_camera_modifier` | 壁から押し出します（`IgnoreEntities(AndDescendants)`） |
| `fort_set_translation_camera_modifier` / `fort_set_rotation_camera_modifier` | グローバルの値で置き換えます |
| `fort_panning_framing_camera_modifier` / `fort_dolly_framing_camera_modifier` | `TargetEntities:[entity]float`を画面の決まった位置に収めます |

典型的な三人称なら、attach to entity（対象）→ boom arm（回転と腕の長さ）→ offset（肩越しなど）→ collision push（壁抜け防止）の順に組みます。確かめたのはboom armまでで、offsetとcollision pushを足した形はまだ試していません。collision pushはPostレイヤーに置く手もあります。

`fort_field_of_view_camera_modifier`だけは`experimental`です。`FieldOfView`はラジアン、16:9基準で、1〜179度に丸められます（digest（v44.00））。公開する島では使わず、カメラ側の`perspective_camera_component.FieldOfView`で決めてください。

削除されたdampen rotation / translationの代わりに補間が欲しい場合は、boom armやcollision pushの`*InterpolationSettings`（critical damperなど）を使います。これでdampenの代わりになるかは、見た目をまだ確認していません。

また、`fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` / `fort_fixed_angle_camera_modifier`は、v43.10から`<epic_internal>`（エラー3593）になって使えません。v44.00の公開digestにもありません。

### 5. 追従は「閾値を超えたときだけ」置き直す（手動でカメラentityを動かす場合）

カメラのentityを自分で動かす場合、サーバーで毎フレームTransformを置き直すと、サーバーの更新間隔でカクつきます。移動量や回転量が閾値（例: 移動30cm / 回転10°）を超えたときだけ置き直しましょう。角度の差は引き算ではなく、向きベクトルの内積（Cos）で比べると、±180°の回り込みを避けられます。

v43.00では、別のentityを中心にしたモディファイアが効かず、カメラのentityをサーバーで毎フレーム対象の後ろへ動かす手動の方式だけが効きました。v44.00のattach to entity + boom armでは、プレイヤー以外のentityも追えています。

見る人のカメラの対象を別のentityにしたいときは、映したいentityのほうにカメラを付けるのではなく、見る人のカメラが追う対象を差し替える形にします。こうすると、見る人の入力とHUDはそのままです。

### 6. 実行時に作ったカメラにモディファイアを積むときの罠

これはv43.00で、独自の物理で動く体をOrbitで追っていたときの話で、v44.00では確かめていません。
まず、カメラのentityはシーンに入れてから積みます。入れる前に積んだものは効かず、カメラは追うentityの足元に残って一人称になりました。`AddEntities`でシーンに入れ、`OnSimulate`の`Sleep(0.0)`の後に`AddModifier` → `AddCamera`の順にすると効きました。そもそも`AddCamera`は、シーンに無いentityのカメラでは失敗します（digest（v44.00））。

次に、衝突をオンにすると、接地中だけ一人称になりました。`EnableCollision := false`で直りましたが、何に当たっていたのかは分かっていません。Fortniteのキャラクター以外を追うときの当たり判定の起点は、未検証です。

回る中心は、足元に置かないでください。体の根（足元）は、接地中に床へわずかにめり込むことがあります。体の子に「足元からN cm上」のentityを作って、`TargetEntity`にします。

`camera_component`のentityのTransformは、モディファイアで動いた後の写す位置を表していません。どこから写っているかは、クライアントの画面で確かめます。

一人称に見えるときは、まずどのカメラが効いているかを切り分けてください。止めて隠した持ち主のFortniteキャラクターの標準カメラが効いていると、何も写っていない一人称に見えます。

### 7. FOV・クリップ面・物理カメラ

`perspective_camera_component.FieldOfView`はラジアンです。度の値をそのまま入れないように注意してください。16:9基準の水平画角で、超ワイド画面ではHor+で広がります。度からラジアンへは`Deg * PiFloat / 180.0`で変換します。既定値は1.570796（= π/2）でした。

`camera_component.NearClippingPlaneDistance`は`var ...:?float`の`@editable`で、`false`なら既定の設定が使われます。`camera_state.NearClippingPlaneDistance`も`?float`です。Far clipping（`FarClippingPlaneDistance`）は削除されていて、v44.00時点ではありません（digestとリリースノートの両方）。

物理カメラの`camera_body.ISO` / `ShutterSpeed`（秒）は、`camera_state.PhysicalCameraWeight`が0.5を超えるときだけ露出に効きます。`camera_lens.FocusDistance:?float`（cm）もあって、未設定なら被写界深度はなしです。

```verse
# 断片
# FOV と近いクリップ面（例）
set Camera.FieldOfView = 90.0 * PiFloat / 180.0
set Camera.NearClippingPlaneDistance = option{10.0}
```

### 8. プレイヤーの向き・インタラクト距離はFortniteカメラ基準（リリースノート（v44.00）の既知の制限）

Scene Graphカメラで見せていても、キャラクターが向く方向とインタラクトできる距離は、裏にあるFortniteのカメラで決まります。そのため、見下ろしや横スクロールでは操作がずれます。

回避策はリリースノートにあります。Third Person ControlsデバイスかSide Scroller Controlsデバイスを置いて、Fortnite側のカメラと操作を見せ方に近い形にしておくことです。どの設定の組み合わせで十分かは、実機でまだ確認していません。

v43.00で「Scene Graphカメラの使用中はインタラクトしにくい（三人称の仕掛けを足すと回避できる）」という不具合に見えていたものも、同じ原因とみられます。

### 9. 公開とexperimentalの扱い

v44.00では、カメラcomponent・部品モディファイア・modifier stackを使った島を公開できると、リリースノートで告知されています。実際の公開検証を通るかは、まだ確認していません。

`fort_field_of_view_camera_modifier`を含め、`@experimental`の型を1つでも使うと公開できません。公開前に、`@experimental`の宣言と自分の`.verse`を突き合わせて洗い出しましょう。

experimentalを避けるために、クラス・`@editable`・enumを残してカメラ部品だけコメントアウトしていた島は、v44.00では戻せます。ただし、dampenモディファイアとFar clippingを使っていた行は戻さず、置き換えてください。

v43.12でのコメントアウト退避の手順は次のとおりです。

1. クラス・`@editable`・enumは消さずに残します（配置済みcomponentが保存時に外れないようにするためです）
2. prefab由来のentityは、prefab本体から消します（インスタンスだけ消しても戻ります）
3. experimentalをオフにするとMCPの`RemoveComponent`は該当クラスを「class filterで除外」と拒否するので、editor Pythonで除去します
4. `ApplyPrefabEdits`してから保存します

### 10. ブレンドとボリュームの扱い

ここは公式ドキュメントのサンプル解説がもとで、実機では確かめていません。
標準のカメラは、0.2秒の線形ブレンドで切り替わります。ブレンドの種類はCut / Linear / SmoothStep / SmootherStepの4つで、長さは秒で決めます。実行時に次のブレンドを指定したい場合は、`transition_configurable`インターフェースを実装したブレンド付きカメラを使います（公式サンプルのblended_*_camera_componentがこの形です）。

`trigger_camera_volume_component`は、プレイヤーがボリュームに入っている間だけ、そのプレイヤー自身のディレクターにカメラを優先度つきで足してくれます。優先度の既定は100です。ボリュームが重なると優先度が高い方が勝ち、出ると低い方に戻ります。

公式サンプルの`VolumeOccupancy`は、リスポーンなどで同じプレイヤーが2回報告されても、enterとexitを1対1に保ちます。ボリュームの出入りでカメラを足し外しするときの参考になります。

[公式ドキュメント](https://dev.epicgames.com/documentation/fortnite/scene-graph-cameras-in-fortnite)のtrigger camera volumeの説明には、`FarClippingPlaneDistance`を設定できるように書かれています。ただ節7のとおりv44.00で削除されていて、公式ページの記載が古くなっているようです。

## 版による違い

| 版 | 違い |
|---|---|
| v42まで | FOVは`perspective_camera_component.FieldOfViewDegrees`（度）でした。モディファイアの位置は`GlobalModifierPosition` / `VisualModifierPosition`の定数で指定し、`AddCamera`の優先度にも渡していました（v43では3506） |
| v43.00まで | `AddModifier(Modifier, Position:rational)`で位置を指定していました（スタックに`FirstPosition` / `LastPosition`）。orbit / fixed point / fixed angleモディファイアが使えました |
| v43.12まで | カメラcomponentとモディファイアは`@experimental`で、使うと島を公開できませんでした。`fort_dampen_*`モディファイアと`FarClippingPlaneDistance:float`があり、`NearClippingPlaneDistance`は`float`でした |

v43.00では、公開サーバーでScene Graphカメラが有効にならない不具合もありました（v43.10で修正されると案内されていました）。

## やってしまいがちなこと

- `AddCamera`の戻り値を捨てると、カメラを外せなくなります
- `GetCameraDirector`は公式APIではないので、自分で拡張関数を書く必要があります
- プレイヤーのディレクターの`CameraModifiers`は映しているカメラに効かないので、Post / Presentationに積んでください
- 追従カメラは、毎フレーム置き直さないでください
- `FieldOfView`に度の値を入れないでください
- 公開する島では`fort_field_of_view_camera_modifier`を使えません（v44.00時点ではexperimentalです）

## 確認したこと
- 公式ドキュメント（digest v44.00の宣言・リリースノート）: AddCamera、モディファイアの正式版と削除、レイヤー、FOVとクリップ面、向きとインタラクト距離の制限。
- ビルドで確認（v44.00）: dampenモディファイアがUnknown identifierになること。
- ビルドで確認（v43.00）: AddCameraの優先度に定数を渡すと3506になること。
- 確認済み（v44.00）: 節4の三人称の組み方のうち、attachからboom armまで（視点の読み取りと画面）。offsetとcollision pushを足した形は未検証。
- 片側だけ確認（v43.00、実機のみ）: 節5の手動追従が効いたこと（追従・向き・高さの変更・解除まで）と、別のentityを中心にしたモディファイアが効かなかったこと。
- 片側だけ確認（v44.00、視点の読み取り）: attach to entity + boom armでプレイヤー以外のentityも追えること。
- 片側だけ確認（v43.00）: 節6の内容。v44.00では未検証。
- 片側だけ確認（v43.12）: FieldOfViewの既定値（1回読んだだけ）と、節9の退避の手順。
- 未検証: 公開検証を通るか、dampenの代わりになるか、Controlsデバイスの設定の組み合わせ、節10の実機での挙動。
- 要確認: 公式ドキュメントのtrigger camera volumeの説明と、v44.00の削除の食い違い。

## 関連
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
