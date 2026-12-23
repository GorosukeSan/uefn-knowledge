# map_layer.IsEnabled

> 要約: Succeeds if this layer is enabled. Fails if it is disabled.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
# Succeeds if this layer is enabled. Fails if it is disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録した層の IsEnabled → Disable → Enable と、グループに P を入れたときの IsActiveFor[P]` → `noMember en=1 act=0 | addMember=ok en=1 act=1 | disabled en=0 act=1 | enabled en=1 act=1 | memberRemoved en=1 act=0 | layerRemoved act=0`
- 片側だけ確認（v44.00 実機）: グループにプレイヤーがいなくても、外しても、登録を外しても成功のまま。失敗するのは Disable の後だけ。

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

isenabled_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        if (Layer.IsEnabled[]):
            Print("マップ層は有効")
        else:
            Print("マップ層は無効")
```
