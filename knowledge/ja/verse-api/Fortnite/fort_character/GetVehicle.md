# fort_character.GetVehicle

> 要約: `InCharacter` の `fort_vehicle` を返す。`fort_vehicle` に関連付いていなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the `fort_vehicle` for `InCharacter`.
# Fails if `InCharacter` is not associated with a `fort_vehicle`.
(InCharacter:fort_character).GetVehicle<native><public>()<transacts><decides>:fort_vehicle
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `fort_character` の値に対して `X.GetVehicle(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `歩いているプレイヤーの GetVehicle[]` → `fail`
- 確認済み（v44.00 実機、乗る前後で fort_vehicle の GetOccupants と一致）: `乗る前の一覧 → AddAgent[P] → 一覧とプレイヤーの GetVehicle → RemoveAgent[P] → 一覧と GetVehicle → AddAgent → RemoveAll → 元の位置へ` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `InCharacter` の `fort_vehicle` を返す。
getvehicle_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetVehicle[]):
                Print("GetVehicle で値が取れた")
            else:
                Print("GetVehicle が失敗した")
```
