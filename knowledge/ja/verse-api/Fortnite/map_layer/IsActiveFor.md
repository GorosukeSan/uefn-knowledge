# map_layer.IsActiveFor

> 要約: Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
IsActiveFor<native><public>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `優先 1 と 2 の層 → どちらが IsActiveFor → 優先 1 の層の Priority を 3 にする → 同点 2 つ（後から登録）→ 先に登録した方を Disable → Enable → 別の entity の層（優先 5）` → `A1=0 B2=1 | A3=0 B2=1 | tie A2=0 B2=1 | tie after A re-enable A2re=0 B2=1 | other entity A2=0 C5=0`
- 片側だけ確認（v44.00 実機）: `優先 1（A）と 2（B）を同じ entity に登録 → A を 3 に → A を 2（同点）→ A を Disable → Enable し直す → 別の entity に優先 5（C）→ C を Disable → B を外す。どれも変更の 0.3 秒後に読む（A/B/C の IsActiveFor）` → `A1B2:[010] A3B2:[100] A2B2:[010] A.Disable:[010] A.Enable:[100] C5:[001] layers E=3 E2=3 C.Disable:[100] removeA:[010] end:[000]`
- 片側だけ確認（v44.00 実機）: 優先度 3 と 2 では 3、同点では後から有効になった方、Disable・取り外しの後は次の層で成功する。変更の直後は前の結果が返るので、少し待って読む。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

map_viewer := class(has_map_member_info){}

isactivefor_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                if (Layer.IsActiveFor[Player]):
                    Print("この層が表示されている")
                else:
                    Print("この層は表示されていない")
```
