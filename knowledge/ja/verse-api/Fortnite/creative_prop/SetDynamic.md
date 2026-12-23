# creative_prop.SetDynamic

> 要約: `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを設定する。物理が無効、または FortPhysicsComponent を持たないプロップでは何も起こらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
SetDynamic<native><public>(Dynamic:logic):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetDynamic の既定・GetMass → 2m 上へ TeleportTo → SetDynamic(true) → GetDynamic と 1 秒で落ちた高さ` → `valid=1 dynamic0=0 mass=38.841908 set->dynamic=0 fell=0.000000` — 物理が無効の状態（島の設定で物理を有効にしていない／この prop に FortPhysicsComponent が無い）。digest の「physics が無効なら何もしない」どおり、SetDynamic(true) の後も GetDynamic は false で、速度・位置・向きは変わらなかった
<!-- CHK:BEGIN -->

## 注意点
- 物理無効、または FortPhysicsComponent がないと効果なし

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを設定する。
setdynamic_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.SetDynamic(true)
```
