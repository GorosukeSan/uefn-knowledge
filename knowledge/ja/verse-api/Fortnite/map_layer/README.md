# map_layer

> 要約: グループのメンバーに、島のマップの代わりに表示するマップ。表示する中身は`View`、見た目は`Appearance`、順位は`Priority`で指定する。レイヤーは重ならない。agentが見るのは1つだけで、自分を含むグループを持つ有効なレイヤーのうち`Priority`が最も高いもの。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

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
| `Group` | `Group<public>:agent_group_interface(member_info)` | このマップを見る人。 |
| `View` | `var View<public>:map_source = external {}` | 画像と、その画像がカバーする範囲。どのレイヤーも1つ持つ。中心の成分が`NaN`、`Inf`、`-Inf`のview、または幅が`NaN`、`Inf`、`-Inf`、0、負のviewは、設定しても無視される。 |
| `Appearance` | `var Appearance<public>:map_appearance = external {}` | グループ全体の見た目。不透明度、歩行時の不透明度、ズーム倍率が`NaN`、`Inf`、`-Inf`の見た目や、ズーム倍率が0か負の見た目は、設定しても無視される。 |
| `Priority` | `var Priority<public>:float = external {}` | 優先度が最も高いものが勝つ。優先度が同じ場合は、agentに対して最後に有効になったsourceが勝つ（登録、有効化、agentがグループに入ったのが後のもの）。Map Controller deviceも同じ順位付けに参加する。`NaN`、`Inf`、`-Inf`を設定しても無視される。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [UI_Map_map_layer_Variance](UI_Map_map_layer_Variance.md) |  |
| [Enable](Enable.md) | このレイヤーを適用できるようにする。 |
| [Disable](Disable.md) | このレイヤーの登録を外さずに、適用を止める。 |
| [IsEnabled](IsEnabled.md) | このレイヤーが有効なら成功する。無効なら失敗する。 |
| [IsActiveFor](IsActiveFor.md) | このレイヤーがagentに見えるマップを提供しているなら成功する。別のsourceや島のマップが提供している場合は失敗する。 |

## 実機での挙動
- v44.00: `View を Width NaN・0・-1・Inf・Center NaN で set → View.Width を読み返し（無視されるか）→ 正しい値で set` → `default=10000.000000 NaN=10000.000000 zero=10000.000000 neg=10000.000000 Inf=10000.000000 centerNaN=10000.000000 good=7000.000000 centerF=100.000000`
- v44.00: `map_layer・map_appearance の見た目（1 段階 1 フィールド。段階ごとに撮影）` → `done`
- v44.00: 登録した層の View と Appearance はミニマップの画面にそのとおり出た。全体の説明は まとめ → MapLayer。
- v44.00: 既定値: Priority 0、View の Width 500。Priority に NaN・Inf を入れても 0 のまま。
