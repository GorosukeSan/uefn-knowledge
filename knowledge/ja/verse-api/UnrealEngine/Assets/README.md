# Assets（モジュール）

> 要約: パーティクルのエフェクトを、好きな場所に出す関数が入ったモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Assets`

## 使い方
次の例は、宝箱を開けた場所に光を出して、3秒たったら止めます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Assets }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

GlowFor(Effect:particle_system, Position:vector3, Seconds:float)<suspends>:void =
    Playing := SpawnParticleSystem(Effect, Position)
    defer:
        Playing.Cancel()
    Sleep(Seconds)
```

返ってくる`cancelable`の`Cancel()`で止めます。火や煙のようにずっと続くエフェクトは、止めるまで出たままなので、必ず変数に入れておきます。1回光って終わるエフェクトなら、受け取らなくても大丈夫です。

## 動きと注意点
- `?Rotation`で向き、`?StartDelay`で始まるまでの秒数を決められます。どちらも省略できます。
- 出した場所に残ります。動く物に付いていかせたいなら、エフェクトをcomponentとして`entity`に付けます。
- 色や数をVerseから変えたいときも、componentとして付ける方法を使います（[Niagaraのエフェクト](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)）。

## 関数
| 関数 | 説明 |
| --- | --- |
| `SpawnParticleSystem` | 渡した位置でエフェクトを再生する。止めるための`cancelable`を返す |

## 関連
- [Niagara とキャラクター追従 VFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
