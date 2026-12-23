# stat_creator_device.SetLevel

> 要約: `Agent`（または `Team`）のステートレベルを更新する。*Number of Levels* が 0 より大きく、*Scope* が *Agent* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Level for `Agent`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*.
# Altering stat Level will set `Agent`'s stat Value to 0.
SetLevel<public>(Agent:agent, Level:int)<transacts><decides>:void = external {}

# Updates stat Level for `Team`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Team*.
# Altering stat Level will set `Team`'s stat Value to 0.
SetLevel<public>(Team:team, Level:int)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch 版 → 元に戻す` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `SetValue[P, 3] → 同じ値 → SetValue[P, 1000000] → SetLevel[P, 1] → SetValue[P, 0]。読み返しとイベントの累計` → `| set3: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | set3again: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | setBig: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | level1: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | set0: ok=1 v=0 lv=0 val=2 lvl=0 max=0 `
- 片側だけ確認（v44.00 実機）: レベルの無い既定の設定では、SetLevel[P, 1] は成功するのに GetLevel は 0 のまま。LevelChangedEvent も出ない（digest は「Number of Levels が 0 より大きいとき成功」と説明）。

## 注意点
- レベルを変えると、そのステート値は 0 になる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setlevel_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.SetLevel[Agent, 2]):
            Print("レベルを 2 にした（値は 0 に戻る）")
        else:
            Print("レベルを設定できない")
```
