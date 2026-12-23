# map_layer.Disable

> 要約: Stops this layer applying without unregistering it.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
# Stops this layer applying without unregistering it.
Disable<override><native>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録 → Disable → Enable → メンバーを外す → 入れ直す（0.3 秒ずつ待つ）の IsEnabled / IsActiveFor` → `registered en=1 act=1 | disabled en=0 act=0 | enabled en=1 act=1 | memberRemoved en=1 act=0 | memberAdded en=1 act=1 | layerRemoved en=1 act=0`
- 確認済み（v44.00 実機、IsEnabled と IsActiveFor）: Disable の直後に同じ処理の中で読むと IsEnabled は失敗、IsActiveFor はまだ成功だった。0.3 秒後はどちらも失敗。登録は残る。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

map_viewer := class(has_map_member_info){}

disable_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        Layer.Disable()
```
