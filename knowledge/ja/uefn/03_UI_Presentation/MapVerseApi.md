# Map Verse API（map_layer でミニマップ・全体マップを差し替える）

> 要約: プレイヤー（またはグループ）ごとに、島のマップの代わりに別の画像・範囲・見た目のマップを見せたいときの、v44.00 で追加された `/Fortnite.com/UI/Map` の `map_layer` の使い方。各プレイヤーに見えるレイヤーは 1 枚だけで、Priority が最大のものが勝つ。登録したレイヤーはラウンドの終わりに捨てられるので、ラウンドごとに `AddMapLayer` し直す。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言と v44.00 のリリースノート。実行時の挙動は未確認）

## 問題 / 背景
- v43.12 までは、マップの見た目を変えるには Map Controller デバイスを置くしかなく、Verse から人ごとに切り替える API は無かった。
- v44.00 で `/Fortnite.com/UI/Map` モジュールが追加された（digest の宣言。`@experimental` は付いていない）。v44.00 のリリースノートにも Map Verse API として載っている。

## 解決策

### 1. 仕組み: map_layer をシミュレーションの entity に登録する
- `map_layer(member_info)` は「グループのメンバーに、島のマップの代わりに見せるマップ」。`enableable`（`Enable` / `Disable` / `IsEnabled`）で、`<final><unique>`。
  - `Group:agent_group_interface(member_info)`: 誰に見せるか（`/Verse.org/AgentGroup`）。`member_info` は `has_map_member_info` を実装する型で、メンバーごとに `Appearance:?map_appearance` を上書きできる（未設定ならレイヤーの見た目）。
  - `var View:map_source`: 何を映すか。`map_capture_source`（ワールドを実時間で撮る）/ `map_texture_source`（`Image:texture`）/ `map_material_source`（`Material:material`）。共通で `Center:vector3`（ワールド座標）と `Width`（正方形の一辺、cm、0 より大きい）。
  - `var Appearance:map_appearance`: `Zoom`（`map_zoom_fixed{Factor}` / `map_zoom_full_frame`）、`Shape`（Default / Square / Circular）、`RotationMode`（Default / On / Off）、`Opacity`（0〜1）、`WalkingOpacity:?float`、`ShowInfoPanel`、`MaskedMaterial:?material`（ライブキャプチャには効かない）。
  - `var Priority:float`。
- 登録: `(Entity:entity).AddMapLayer(Layer):result(void, add_map_layer_error)`。シミュレーションの entity に足す。既に登録済み、または entity がワールドに無いとエラー。外すのは `RemoveMapLayer`、一覧は `GetMapLayers()`。
- `NaN` / `Inf` / 0 以下の幅・倍率などを入れた設定は「無視される」（エラーにならず、前の値のまま）。値を計算で作るときは、範囲を確かめてから入れる（未検証: digest の説明に基づく。実行時の確認は無い）。

### 2. どのレイヤーが見えるか（優先度の規則）
- **レイヤーは重ならない**。各プレイヤーに見えるのは 1 枚だけで、「有効（Enable）で、そのプレイヤーを含むグループを持つレイヤーのうち `Priority` が最大のもの」。
- 同じ優先度なら、そのプレイヤーにとって最後に有効になったもの（登録・Enable・グループに入ったのが後のもの）が勝つ（未検証: digest の説明に基づく。実行時の確認は無い）。
- **Map Controller デバイスも同じ順位付けに入る**。デバイスと併用するときは、デバイスの優先度と数値をそろえて決める。
- 今どのレイヤーが見えているかは `Layer.IsActiveFor[Agent]`（別のソースや島のマップが見えていれば失敗）。
- 見た目は、勝ったレイヤーの `map_appearance` が丸ごと使われる（項目ごとに混ざらない）。

### 3. ラウンドごとに登録し直す
- 登録したレイヤーは**ラウンドの終わりに捨てられる**。次のラウンドの開始時に `AddMapLayer` し直す（digest の説明と v44.00 のリリースノート）。ラウンドの始まりで動く処理（`OnBeginSimulation` など）に登録を置く。
- 一時的に止めたいだけなら、`RemoveMapLayer` ではなく `Disable()` を使う（登録は残る）。

### 登録する
`map_layer` の生成（`Group` / `View` / `Appearance` / `Priority`）と `AddMapLayer`。`AddMapLayer` は `result` を返すので、成功を確かめてから `Enable()` する。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# メンバーごとの上書きは無し: 全員がレイヤーの見た目を使う
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# 置き場所: シミュレーションの entity に付ける component。OnBeginSimulation はラウンドの開始ごとに動く
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 登録したレイヤーはラウンドの終わりに捨てられるので、ラウンドごとに作って登録し直す
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # このレイヤーをプレイヤーに見せる
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})
```

### 一時的に止める
一時的に止めたいだけなら `Disable()` / `Enable()`（登録は残る）。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# メンバーごとの上書きは無し: 全員がレイヤーの見た目を使う
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# 置き場所: シミュレーションの entity に付ける component。OnBeginSimulation はラウンドの開始ごとに動く
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 登録したレイヤーはラウンドの終わりに捨てられるので、ラウンドごとに作って登録し直す
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # このレイヤーをプレイヤーに見せる
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})

    # レイヤーを一時的に止める。登録は残るので、Resume で戻せる
    Pause<public>():void =
        if (Current := Layer?):
            Current.Disable()

    Resume<public>():void =
        if (Current := Layer?):
            Current.Enable()
```

### 今見えているか確かめる
`IsActiveFor[Agent]` は失敗する式なので、`if` などの条件の中で呼ぶ。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# メンバーごとの上書きは無し: 全員がレイヤーの見た目を使う
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# 置き場所: シミュレーションの entity に付ける component。OnBeginSimulation はラウンドの開始ごとに動く
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 登録したレイヤーはラウンドの終わりに捨てられるので、ラウンドごとに作って登録し直す
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # このレイヤーをプレイヤーに見せる
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})

    # このレイヤーがプレイヤーに見えているマップなら成功。別のソースや島のマップが見えていれば失敗
    IsShownTo<public>(Agent:agent)<decides><reads>:void =
        Current := Layer?
        Current.IsActiveFor[Agent]
```

未検証: 上のコードは digest のシグネチャから組んだ形で、型チェックまで。実行時の挙動（レイヤーの生成・見た目）は実機で確かめる。

### 4. 名前の衝突に注意（未検証）
- 自分で `Map` という名前のモジュール・フォルダ・関数を持っているプロジェクトは、`/Fortnite.com/UI` を using すると `Map` が曖昧になるおそれがある（v44.00 の `/Verse.org/SceneGraph` の `UI` と同じ種類の衝突。実ビルドでは未確認）。衝突したら、自分の側を親モジュールから書くか、完全修飾にする。

## アンチパターン
- 最初のラウンドで 1 回だけ `AddMapLayer` して、2 ラウンド目以降にマップが戻ったのに気づかない。
- 複数のレイヤーが重なって見えると思って、部分だけ違うレイヤーを積む（見えるのは 1 枚だけ）。
- Map Controller デバイスの優先度を考えずにレイヤーを足す。

## 関連
- [FortniteHUDControl](FortniteHUDControl.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
