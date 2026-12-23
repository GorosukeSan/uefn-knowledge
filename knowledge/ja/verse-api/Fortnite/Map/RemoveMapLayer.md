# Map.RemoveMapLayer

> 要約: Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
(Entity:entity).RemoveMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, remove_map_layer_error)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.RemoveMapLayer(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `層を付けた entity を RemoveFromParent したとき（ワールドから出る）の GetMapLayers・IsActiveFor` → `inWorld n=1 act=1 | afterRemoveFromParent n=0 act=1`
- 確認済み（v44.00 実機、戻り値と GetMapLayers の数）: 登録済みの層は成功、外した後・登録していない層はエラー。
- 確認済み（v44.00 実機、戻り値と IsActiveFor）: 登録に使ったのとは別の entity からでも外せた。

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

removemaplayer_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        Result := Entity.RemoveMapLayer(Layer)
        if (Result.GetSuccess[]):
            Print("マップ層を外した")
        else:
            Print("外せなかった（登録されていない）")
```
