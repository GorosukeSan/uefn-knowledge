# has_map_member_info

> 要約: Verseで差し替えた地図を、見る人ごとに違う拡大率や濃さで見せるための情報です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
[map_layer](../map_layer/README.md)は、見せる相手を1人ずつの情報付きで持ちます。その情報の型になるのがこのインターフェースで、`map_layer`を使うなら、これを実装したクラスを必ず1つ書きます。

全員に同じ見た目でよければ、`Appearance`を`false`にするだけで終わりです。同じ地図を「偵察役にだけ広く見せる」のように変えたいときに、`Appearance`へ中身を入れます。

## 使い方
普通の人には4倍に拡大した地図、偵察役には2倍の広い地図を見せる例です。地図は1枚で、違うのはメンバーの情報だけです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# false なら、レイヤーの見た目を使う
area_map_member := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

area_map_component<public> := class<final_super>(component):
    # 映す範囲の一辺（cm）
    @editable
    MapWidth:float = 20000.0

    Viewers:agent_group(area_map_member) = agent_group(area_map_member){}
    var ActiveLayer:?map_layer(area_map_member) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Layer := map_layer(area_map_member):
            Group := Viewers
            View := map_capture_source:
                Center := vector3{}
                Width := MapWidth
            Appearance := map_appearance{Zoom := map_zoom_fixed{Factor := 4.0}}
            Priority := 10.0
        Added := Entity.AddMapLayer(Layer)
        if (Added.GetSuccess[]):
            set ActiveLayer = option{Layer}
        else:
            Print("地図を登録できなかった")

    OnEndSimulation<override>():void =
        if (Layer := ActiveLayer?):
            Entity.RemoveMapLayer(Layer)
        set ActiveLayer = false
        (super:)OnEndSimulation()

    ShowTo<public>(Agent:agent):void =
        Viewers.AddMember(Agent, area_map_member{})

    # 偵察役には、広い範囲を見せる
    ShowToScout<public>(Agent:agent):void =
        ScoutView := map_appearance{Zoom := map_zoom_fixed{Factor := 2.0}}
        Viewers.AddMember(Agent, area_map_member{Appearance := option{ScoutView}})

    HideFrom<public>(Agent:agent):void =
        Viewers.RemoveMember(Agent)
```

レイヤーの見た目とメンバーの見た目は、項目ごとに混ざりません。`ScoutView`のように`Zoom`だけを書くと、濃さなどの残りは、レイヤーの値ではなく[map_appearance](../map_appearance/README.md)のデフォルトになります。レイヤーで濃さも変えているなら、同じ値をメンバーの側にも書きます。

違う映像や範囲を見せたいときは、この情報では足りません。`map_layer`をもう1枚作ります。

## 動きと注意点
- `Appearance`の数に`NaN`や`Inf`がある場合と、拡大率が0以下の場合は、メンバーの見た目が無視されて、レイヤーの見た目になります。計算で出した拡大率を入れるときは、0より大きいことを確かめます。
- もう入っている人に`AddMember`を呼ぶと、情報だけが新しい物に置き換わります。人数は増えないので、例の2つの関数はどちらの順番で呼んでも大丈夫です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Per member settings for a `map_layer`.
has_map_member_info<native><public> := interface(member_info_interface):
    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom factor that is not greater than `0.0`, is ignored, the member gets the layer appearance.
    Appearance<public>:?map_appearance = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Appearance` | `?map_appearance` | この人にだけ使う見た目。`false`ならレイヤーの見た目を使う。 |

## 関連
- [map_layer](../map_layer/README.md)
- [map_appearance](../map_appearance/README.md)
- [agent_group](../../Verse/agent_group/README.md)
