# Map Verse API（map_layer でミニマップ・全体マップを差し替える）

> 要約: プレイヤーやグループごとに別のマップを見せたい、登録したマップが次のラウンドで元に戻る、というときの`map_layer`の使い方です。見えるレイヤーは1人につき1枚だけです。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言と v44.00 のリリースノート。実行時の挙動は未確認）

## できること

`/Fortnite.com/UI/Map`の`map_layer`を使うと、島のマップの代わりに、別の画像・範囲・見た目のマップを人ごとに見せられます。Map Controllerデバイスを置かなくても、Verseから切り替えられます（v43.12まではデバイスを置くしかありませんでした）。このモジュールに`@experimental`は付いていません。

## 使い方

### 1. 仕組み: map_layerをシミュレーションのentityに登録する

`map_layer(member_info)`は「グループのメンバーに、島のマップの代わりに見せるマップ」です。`<final><unique>`が付いた`enableable`なので、`Enable` / `Disable` / `IsEnabled`が使えます。持っている中身は次のとおりです。

| 項目 | 内容 |
|---|---|
| `Group:agent_group_interface(member_info)` | 誰に見せるか（`/Verse.org/AgentGroup`）。`member_info`は`has_map_member_info`を実装する型で、メンバーごとに`Appearance:?map_appearance`を上書きできます（未設定ならレイヤーの見た目です）。 |
| `var View:map_source` | 何を映すか。`map_capture_source`（ワールドを実時間で撮る）、`map_texture_source`（`Image:texture`）、`map_material_source`（`Material:material`）があります。共通で`Center:vector3`（ワールド座標）と`Width`（正方形の一辺、cm、0より大きい）を持ちます。 |
| `var Appearance:map_appearance` | `Zoom`（`map_zoom_fixed{Factor}` / `map_zoom_full_frame`）、`Shape`（Default / Square / Circular）、`RotationMode`（Default / On / Off）、`Opacity`（0〜1）、`WalkingOpacity:?float`、`ShowInfoPanel`、`MaskedMaterial:?material`（ライブキャプチャには効きません）。 |
| `var Priority:float` | どのレイヤーを見せるかの優先度です。 |

登録は`(Entity:entity).AddMapLayer(Layer):result(void, add_map_layer_error)`で、シミュレーションのentityに足してあげます。登録済みの場合や、entityがワールドに無い場合はエラーになります。外すのは`RemoveMapLayer`、一覧を取るのは`GetMapLayers()`です。

`NaN`や`Inf`、0以下の幅や倍率を入れた設定は無視されます。エラーにはならず前の値のままなので、値を計算で作るときは範囲を確かめてから入れてください。これはdigestの説明がもとで、実行時にはまだ確かめていません。

### 2. どのレイヤーが見えるか（優先度の規則）

レイヤーは重なりません。見えるのは1人につき1枚で、有効（Enable）で、そのプレイヤーを含むグループを持つレイヤーのうち、`Priority`が最大のものです。

同じ優先度の場合は、そのプレイヤーにとって最後に有効になったものが勝ちます。登録・Enable・グループへの参加が後のもの、という意味です。こちらもdigestの説明がもとで、未検証です。

Map Controllerデバイスも同じ順位付けに入るので、併用するならデバイスの優先度と数値をそろえて決めます。今そのレイヤーが見えているかは`Layer.IsActiveFor[Agent]`で調べます。見た目は、勝ったレイヤーの`map_appearance`が丸ごと使われて、項目ごとには混ざりません。

### 3. ラウンドごとに登録し直す

登録したレイヤーは、ラウンドの終わりに捨てられます。そのため、`OnBeginSimulation`のようなラウンドの始まりで動く処理に登録を置きます。一時的に止めたいだけなら、`RemoveMapLayer`ではなく`Disable()`を使いましょう。

### 登録する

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

`map_layer`を作って`AddMapLayer`し、`ShowTo`でプレイヤーを見せる相手に追加するコンポーネントです。`AddMapLayer`は`result`を返すので、成功を確かめてから`Enable()`しています。

このコードはdigestのシグネチャから組んだ形で、型チェックまでです。レイヤーの生成や見た目は未検証なので、実機で確かめてください。

### 一時的に止める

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

`Pause`と`Resume`を足した形です。`Disable()`しても登録は残るので、`Enable()`で戻せます。

### 今見えているか確かめる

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

`IsActiveFor[Agent]`は失敗する式なので、`if`などの条件の中で呼びます。上のコードでは`IsShownTo`として包んでいて、別のソースや島のマップが見えていれば失敗します。

### 4. 名前の衝突に注意

自分で`Map`という名前のモジュール・フォルダ・関数を持っている場合、`/Fortnite.com/UI`をusingすると`Map`が曖昧になるおそれがあります。v44.00の`/Verse.org/SceneGraph`の`UI`と同じ種類の衝突です。実ビルドでは未検証ですが、衝突したら自分の側を親モジュールから書くか、完全修飾にします。

### 5. 場面ごとに見た目を丸ごと入れ替える

```verse
# 断片: Layer は登録済みの map_layer、Center と Width は映したい範囲
set Layer.View = map_capture_source{Center := Center, Width := Width}
set Layer.Appearance = map_appearance{Zoom := map_zoom_fixed{Factor := 2.5}, Shape := map_shape.Circular, RotationMode := map_rotation_mode.On}
set Layer.Priority = 10.0
```

登録済みのレイヤーの`View`・`Appearance`・`Priority`を書き換える形です。普段・探索中・注目中のような場面はenumで持ち、変わったときだけ`map_appearance`を作って入れます。

v44.00の`map_appearance`には、ミニマップを画面のどこに置くかの項目がありません。画面の下などに出したい場合は、自作のUIでレーダーを描いて、標準のミニマップと役割を分けましょう。

`map_capture_source`は実際の景色を写すので、動く物に上向きの印を付ければマップに映る見込みですが、まだ確かめていません。暗い画面での扱いは[DarknessAndFlashlight](DarknessAndFlashlight.md)を見てください。

## やりがちな失敗

- 最初のラウンドで1回だけ`AddMapLayer`すると、2ラウンド目以降にマップが戻っていても気づきにくいです。
- レイヤーは重ならないので、部分だけ違うレイヤーを積んでも意図どおりになりません。
- レイヤーを足すときは、Map Controllerデバイスの優先度も考えてください。

## 確認したこと
- このページの内容はdigestの宣言とv44.00のリリースノートがもとで、実行時の挙動は確認していません。
- 型チェック済み（v44.00）: 登録・停止・確認の3つのコード。
- 未検証: 無効な値が無視されること、同じ優先度の勝ち負け、`Map`の名前の衝突、動く物がマップに映ること。
- ビルドで確認（v44.00）: 5の書き方。実機は未確認です。

## 関連
- [FortniteHUDControl](FortniteHUDControl.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
