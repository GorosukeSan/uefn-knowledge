# progress_objective.SetProgress

> 要約: 進み具合を設定する。値は 0〜RequiredProgress に丸められる。Activate 前は、必要量に届かない値なら State は Inactive のまま（必要量以上を設定すると Complete になる）。Activate 後も、必要量に届くと Complete になり、そこから下げると Active に戻る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Sets current progress, clamped to `[0, RequiredProgress]`.
SetProgress<native><final><public>(InProgress:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate 前に 5、Activate 後に 10・15・-1 を SetProgress して Progress と State` → `inactive set5: state=Inactive | activate=ok set10: state=Complete | set15: progress=10.000000 | set-1: progress=0.000000 state=Active`
- 片側だけ確認（v44.00 実機）: `別の必要量と観察手段: RequiredProgress 3 で、Activate 前後に 100 / -100 / 2.9999 / 3.0 を設定し、GetProgress の文字（X / Y）と State も読む` → `inactive set100: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | activate=ok: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | set100: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | set-100: progress=0.000000 required=3.000000 state=Active text=[0 / 3] | set2.9999: progress=2.999900 required=3.000000 state=Active text=[2.9999 / 3] | set3.0: progress=3.000000 required=3.000000 state=Complete text=[3 / 3]`
- 片側だけ確認（v44.00 実機）: `別の経路: SetRequiredProgress を進み具合より小さくしたとき Progress が丸められるか。必要量が負のとき。SetProgress(NaN)` → `required 10->5 with progress 8: progress=5.000000 required=5.000000 state=Complete text=[5 / 5] | required -3: progress=0.000000 required=0.000000 state=Complete text=[0 / 0] | NaN after progress 5 (required 10): progress=10.000000 required=10.000000 state=Complete text=[10 / 10]`
- 片側だけ確認（v44.00 実機）: `RequiredProgress 3 の objective で SetProgress(1) / (5) / (-2)` → `p1=1.000000 over=3.000000 neg=0.000000 progressText=0 / 3`

## 注意点
- 範囲外の値は丸められる（15 → 10、-1 → 0）。Complete から -1 にすると State は Active に戻る。
- Activate 前でも、必要量以上を設定すると State は Complete になる。

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Advance(O:progress_objective)<transacts>:void =
    O.SetRequiredProgress(10.0)
    # 必要量に届くと完了する
    O.SetProgress(3.0)
```
