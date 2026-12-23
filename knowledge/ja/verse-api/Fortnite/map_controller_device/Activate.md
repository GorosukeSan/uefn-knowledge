# map_controller_device.Activate

> 要約: マップコントローラーを`Agent`のマップコントローラースタックに追加する。複数が有効な場合は*Map Priority*が最も高いものが使われる。`Agent`を省略するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the map controller to the provided `Agent`'s map controller stack.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>(Agent:agent):void = external {}

# Adds the map controller to all `agent`s in the experience.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `優先 1 の層と map_controller_device.Activate(P)。0.5 秒ずつ待って IsActiveFor: 層だけ → 装置を Activate → 層を -1 → 0 → 100 → 装置を Deactivate → 層を入れ直さずに優先 0` → `layer1 en=1 act=1 | +controller en=1 act=1 | prio-1 en=1 act=0 | prio0 en=1 act=1 | prio100 en=1 act=1 | prio-1,deactivated en=1 act=1`
- 片側だけ確認（v44.00 実機）: `優先 1 の層（P が見る）と map_controller_device.Activate(P) の順番ごとの IsActiveFor、優先 -1 の層` → `before=1 afterControllerActivate=1 prio-1=1 prio100=1 afterDeactivate=1`
- 片側だけ確認（v44.00 実機）: `（置いた装置で取り直し）GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- 片側だけ確認（v44.00 実機）: `GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人のマップコントローラースタックに追加する。
        Device.Activate(Agent)
```
