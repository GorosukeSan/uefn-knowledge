# map_layer
> 要約: プレイヤーに見せる1枚の地図です。見せる相手・映す物・見た目・優先度をまとめて持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使い方
探索中の人にだけ、手描きの宝の地図を見せる例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

treasure_map_member := class(has_map_member_info):
    # false なら、地図の側の見た目を使う
    Appearance<override>:?map_appearance = false

treasure_map_component<public> := class<final_super>(component):
    @editable
    MapImage<public>:texture

    # 絵が表す範囲の一辺（cm）
    @editable
    MapWidth:float = 20000.0

    Explorers:agent_group(treasure_map_member) = agent_group(treasure_map_member){}
    var ActiveLayer:?map_layer(treasure_map_member) = false

    # ラウンドごとに動くので、毎回登録し直される
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Layer := map_layer(treasure_map_member):
            Group := Explorers
            View := map_texture_source:
                Center := vector3{}
                Width := MapWidth
                Image := MapImage
            Priority := 10.0
        Added := Entity.AddMapLayer(Layer)
        if (Added.GetSuccess[]):
            set ActiveLayer = option{Layer}
        else:
            Print("地図を登録できなかった")

    OnEndSimulation<override>():void =
        if (Layer := ActiveLayer?):
            Removed := Entity.RemoveMapLayer(Layer)
            if (Removed.GetError[]):
                Print("地図の登録を外せなかった")
        set ActiveLayer = false
        (super:)OnEndSimulation()

    ShowTo<public>(Agent:agent):void =
        Explorers.AddMember(Agent, treasure_map_member{})

    HideFrom<public>(Agent:agent):void =
        Explorers.RemoveMember(Agent)
```

`ShowTo`で入れた人だけ地図が変わり、`HideFrom`で元に戻ります。人の出入りは`Group`に任せ、地図は1枚を使い回します。componentが終わるときは、`RemoveMapLayer`で登録を外します。

## 動きと注意点
### 見えるのは1人につき1枚
地図は重なりません。その人が`Group`にいて有効な地図のうち、`Priority`が一番高い1枚だけが見えます。同じ値なら、後から有効になった方です。「いつもの地図に印だけ足す」ことはできないので、印も含めた絵を用意します。

[map_controller_device](../map_controller_device/README.md)も同じ順番に加わります。起動したデバイスは優先度0の地図と同じ扱いで、1の地図には負け、-1の地図には勝ちました（v44.00）。必ず見せたい地図は、1以上にしておきます。

### 見えているかを調べる
`IsActiveFor[Agent]`は、本当にその人に見えているかを返します。ただし、切り替えた直後は前の結果が返るので、少し待ってから読みます（0.3秒待つと正しく読めました。v44.00）。`IsEnabled[]`の方は「止めていないか」だけなので、誰も入っていなくても成功します。

### 無視される値
`View`の幅を0以下にする、`Priority`に`NaN`を入れるといった設定は、エラーも出さずに無視され、前の値が残ります。変わらないときは、計算した値を疑ってください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
map_layer<native><public>(member_info:subtype(has_map_member_info)) := class<final><unique>(enableable):
    (/Fortnite.com/UI/Map/map_layer:)UI_Map_map_layer_Variance<private>():tuple(member_info) = external {}

    # Allows this layer to apply.
    Enable<override><native>():void

    # Stops this layer applying without unregistering it.
    Disable<override><native>():void

    # Succeeds if this layer is enabled. Fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4400}
    # Who sees this map.
    Group<public>:agent_group_interface(member_info)

    @available {MinUploadedAtFNVersion := 4400}
    # The image and the area it covers. Every layer supplies one. Setting a view with a `NaN`, `Inf` or `-Inf` center component, or with a width that is `NaN`, `Inf`, `-Inf`, zero or negative, is ignored.
    var View<public>:map_source = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for the whole group. Setting an appearance with a `NaN`, `Inf` or `-Inf` opacity, walking opacity or zoom factor, or with a zoom factor that is zero or negative, is ignored.
    var Appearance<public>:map_appearance = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Highest priority wins. Between equal priorities the source that most recently became active for the agent wins: registered, enabled or holding the agent later. Map Controller devices take part in the same ordering. Setting it to `NaN`, `Inf` or `-Inf` is ignored.
    var Priority<public>:float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
    IsActiveFor<native><public>(Agent:agent)<decides><reads>:void
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Group` | `agent_group_interface(member_info)` | 見せる相手の集まり。 |
| `View` | `map_source` | 映す物と範囲。 |
| `Appearance` | `map_appearance` | 見た目。 |
| `Priority` | `float` | 優先度。大きい方が見える。デフォルトは0。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 登録したまま止める。 |
| `IsEnabled` | 止めていなければ成功する。 |
| `IsActiveFor` | その人に今見えていれば成功する。 |
| `UI_Map_map_layer_Variance` | エンジンの内部用。呼べない。 |

## 関連
- [Map（登録の関数）](../Map/README.md)
- [マップのVerse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
