# fort_vehicle.GetPassengers

> 要約: 乗り物に乗っている`fort_character`を配列で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}
GetPassengers<public>()<transacts>:[]fort_character = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}`: 非推奨

## 実機での挙動
- 確認済み（v44.00 実機、車側の一覧とプレイヤー側の GetVehicle が一致）: `乗る前の一覧 → AddAgent[P] → 一覧とプレイヤーの GetVehicle → RemoveAgent[P] → 一覧と GetVehicle → AddAgent → RemoveAll → 元の位置へ` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## 注意点
- 非推奨：`GetOccupants`を使う。`fort_character`が必要なら`Agent.GetFortCharacter[]`で変換する。

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 乗り物に乗っている`fort_character`を配列で返す。
getpassengers_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Value := Vehicle.GetPassengers()
            Print("GetPassengers を取得した")
```
