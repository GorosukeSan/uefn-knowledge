# stat_creator_device.GetValue

> 要約: `Agent`（または `Team`）のステート値を返す。*Scope* が *Player* で、`Agent` がデバイスの要件チェックを満たす場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns stat Value for `Agent`.
# Succeeds if *Scope* is set to *Player* and `Agent` passes the requirement checks on the device.
GetValue<public>(Agent:agent)<transacts><decides>:int = external {}

# Returns stat Value for `Team`.
# Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
GetValue<public>(Team:team)<transacts><decides>:int = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、SetValue の後の読み返しと、負の値が 0 になる）: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch 版 → 元に戻す` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `SetValue[P, 3] → 同じ値 → SetValue[P, 1000000] → SetLevel[P, 1] → SetValue[P, 0]。読み返しとイベントの累計` → `| set3: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | set3again: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | setBig: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | level1: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | set0: ok=1 v=0 lv=0 val=2 lvl=0 max=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvalue_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Value := Device.GetValue[Agent]):
            Print("値 {Value}")
        else:
            Print("値を取得できない")
```
