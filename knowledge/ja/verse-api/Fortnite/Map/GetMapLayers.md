# Map.GetMapLayers

> 要約: Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetMapLayers(...)` と呼ぶ

## 実機での挙動
- 確認済み（v44.00 実機、AddMapLayer / RemoveMapLayer の戻り値と一致）: 登録の前 0、登録の後 1、外した後 0。ワールドにない entity では 0。
- 片側だけ確認（v44.00 実機）: 2 つの entity に 2 枚と 1 枚を登録すると、どちらの entity から読んでも 3。シミュレーション entity から読んでも同じ数。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

map_viewer := class(has_map_member_info){}

getmaplayers_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Entity.AddMapLayer(MakeLayer())
        Layers := Entity.GetMapLayers()
        Print("登録中のマップ層: {Layers.Length} 個")
```
