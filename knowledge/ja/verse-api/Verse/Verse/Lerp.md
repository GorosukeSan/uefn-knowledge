# Verse.Lerp

> 要約: 2つの値の間を、割合で取り出します。`0.0`なら始まり、`1.0`なら終わり、`0.5`なら真ん中です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
音量や大きさを、時間をかけて変えるときの基本の形です。経過時間から割合を出し、`Lerp`に渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# Seconds 秒かけて From から To へ変え、途中の値を毎フレーム Apply に渡す
Animate(From:float, To:float, Seconds:float, Apply:type {_(:float):void})<suspends>:void =
    StartSeconds := GetSimulationElapsedTime()
    loop:
        Elapsed := GetSimulationElapsedTime() - StartSeconds
        if (Elapsed >= Seconds):
            break
        Apply(Lerp(From, To, Elapsed / Seconds))
        Sleep(0.0)
    # 最後は、ちょうど To で終わらせる
    Apply(To)
```

割り算の前に終わりかどうかを見ているので、`Seconds`に`0.0`を渡しても`NaN`にはならず、すぐに`To`になります。

割合を[Easing](../Easing/README.md)の関数に通してから渡すと、始めと終わりがなめらかになります。

## 動きと注意点
- 割合が0〜1の外でも止まらず、その先まで伸ばした値になります。`Lerp(0.0, 10.0, 1.5)`は`15.0`です。収めたいときは割合を`Clamp`します。
- 引数はどれも有限の値にします。
- 反対に、値から割合を求めるには`(Value - From) / (To - From)`と書きます。専用の関数はありません（v44.10）。

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
Lerp<native><public>(From:float, To:float, Parameter:float)<reads><predicts>:float
```

## 関連
- [Clamp](Clamp.md)
