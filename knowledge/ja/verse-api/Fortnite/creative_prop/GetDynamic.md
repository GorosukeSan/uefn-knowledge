# creative_prop.GetDynamic

> 要約: `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
GetDynamic<native><public>()<reads>:logic
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetDynamic(false) → GetDynamic → SetLinearVelocity(上 800) → 速度と位置の変化` → `dynamic=0 v=(L=0.000000,U=0.000000,F=0.000000) moved=0.000000` — 物理が無効の状態（島の設定で物理を有効にしていない／この prop に FortPhysicsComponent が無い）。digest の「physics が無効なら何もしない」どおり、SetDynamic(true) の後も GetDynamic は false で、速度・位置・向きは変わらなかった
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを返す。
getdynamic_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.GetDynamic() = true):
            Print("GetDynamic は true")
        else:
            Print("GetDynamic は false")
```
