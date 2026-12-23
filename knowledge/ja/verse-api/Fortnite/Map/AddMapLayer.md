# Map.AddMapLayer

> 要約: Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
(Entity:entity).AddMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, add_map_layer_error)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.AddMapLayer(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ワールドにない entity に AddMapLayer → ワールドの entity に AddMapLayer → 同じ層をもう一度 → GetMapLayers の数 → RemoveMapLayer → もう一度 RemoveMapLayer → 別の未登録の層を RemoveMapLayer → GetMapLayers の数` → `offWorld=error n=0 | inWorld=ok again=error n=1 | remove=ok removeAgain=error removeOther=error n=0`
- 片側だけ確認（v44.00 実機）: `entity に足した層の GetMapLayers を、その entity・別の entity・シミュレーション entity から読む。層を付けた entity を RemoveFromParent → 0.5 秒後。Priority の既定値と NaN・Inf` → `prio default=0.000000 NaN=0.000000 Inf=0.000000 defaultWidth=500.000000 | own=1 other=1 sim=1 addFromOther=error | entity removed: own=0 sim=1 en=1 act=1 | removeFromOther=ok en=1 act=0`
- 確認済み（v44.00 実機、戻り値と GetMapLayers の数）: ワールドにない entity ではエラー、ワールドの entity では成功、同じ層の 2 回目はエラー。
- 確認済み（v44.00 実機、シミュレーション entity から見た数と IsActiveFor）: 登録先はシミュレーション entity の 1 か所。登録に使った entity を RemoveFromParent しても層は残り、見え続ける。外すには RemoveMapLayer を呼ぶ。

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

addmaplayer_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Result := Entity.AddMapLayer(Layer)
        if (Result.GetSuccess[]):
            Print("マップ層を登録した")
        else:
            Print("登録できなかった（ワールドにない、または登録済み）")
```
