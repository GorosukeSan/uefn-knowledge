# stat_creator_device.SetLevelForMatch

> 要約: マッチのステートレベルを更新する。*Number of Levels* が 0 より大きく、*Scope* が *Match* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Level for the match.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* .
# Altering stat Level will set the Match's stat Value to 0.
SetLevelForMatch<public>(Level:int)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch 版 → 元に戻す` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->

## 注意点
- レベルを変えると、マッチのステート値は 0 になる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setlevelformatch_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.SetLevelForMatch[2]):
            Print("マッチのレベルを 2 にした")
        else:
            Print("設定できない")
```
