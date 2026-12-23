# stat_creator_device.SetValueForMatch

> 要約: マッチのステート値を更新する。*Scope* が *Match* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Value for the match.
# Succeeds if *Scope* is set to *Match*.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValueForMatch<public>(Value:int)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch 版 → 元に戻す` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->

## 注意点
- レベルがない場合は 0 から *Max Value* に制限される。レベルがある場合は制限されず、範囲外の値はレベルの増減に換算される。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalueformatch_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.SetValueForMatch[10]):
            Print("マッチの値を 10 にした")
        else:
            Print("設定できない")
```
