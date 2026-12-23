# map_layer

> 要約: A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Group` | `Group<public>:agent_group_interface(member_info)` | Who sees this map. |
| `View` | `var View<public>:map_source = external {}` | The image and the area it covers. Every layer supplies one. Setting a view with a `NaN`, `Inf` or `-Inf` center component, or with a width that is `NaN`, `Inf`, |
| `Appearance` | `var Appearance<public>:map_appearance = external {}` | Appearance for the whole group. Setting an appearance with a `NaN`, `Inf` or `-Inf` opacity, walking opacity or zoom factor, or with a zoom factor that is zero |
| `Priority` | `var Priority<public>:float = external {}` | Highest priority wins. Between equal priorities the source that most recently became active for the agent wins: registered, enabled or holding the agent later. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [UI_Map_map_layer_Variance](UI_Map_map_layer_Variance.md) |  |
| [Enable](Enable.md) | Allows this layer to apply. |
| [Disable](Disable.md) | Stops this layer applying without unregistering it. |
| [IsEnabled](IsEnabled.md) | Succeeds if this layer is enabled. Fails if it is disabled. |
| [IsActiveFor](IsActiveFor.md) | Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `View を Width NaN・0・-1・Inf・Center NaN で set → View.Width を読み返し（無視されるか）→ 正しい値で set` → `default=10000.000000 NaN=10000.000000 zero=10000.000000 neg=10000.000000 Inf=10000.000000 centerNaN=10000.000000 good=7000.000000 centerF=100.000000`
- 片側だけ確認（v44.00 実機）: `map_layer・map_appearance の見た目（1 段階 1 フィールド。段階ごとに撮影）` → `done`
- 確認済み（v44.00 実機、AddMapLayer の戻り値と画面）: 登録した層の View と Appearance はミニマップの画面にそのとおり出た。全体の説明は まとめ → MapLayer。
- 片側だけ確認（v44.00 実機）: 既定値: Priority 0、View の Width 500。Priority に NaN・Inf を入れても 0 のまま。
