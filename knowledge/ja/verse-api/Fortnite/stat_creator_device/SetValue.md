# stat_creator_device.SetValue

> 要約: `Agent`（または `Team`）のステート値を更新する。*Scope* が *Agent* で、`Agent` がデバイスの要件チェックを満たす場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Value for `Agent`.
# Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValue<public>(Agent:agent, Value:int)<transacts><decides>:void = external {}

# Updates stat Value for `Team`.
# Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValue<public>(Team:team, Value:int)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、読み返しと、負の値が 0 になる）: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch 版 → 元に戻す` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `SetValue[P, 3] → 同じ値 → SetValue[P, 1000000] → SetLevel[P, 1] → SetValue[P, 0]。読み返しとイベントの累計` → `| set3: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | set3again: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | setBig: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | level1: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | set0: ok=1 v=0 lv=0 val=2 lvl=0 max=0 `
- 片側だけ確認（v44.00 実機）: 同じ値を入れ直しても成功するが、ValueChangedEvent は出ない。既定の設定で 1000000 を入れてもそのまま入る。

## 注意点
- レベルがない場合は 0 から *Max Value* に制限される。レベルがある場合は制限されず、範囲外の値はレベルの増減に換算される。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalue_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.SetValue[Agent, 10]):
            Print("値を 10 にした")
        else:
            Print("値を設定できない")
```
