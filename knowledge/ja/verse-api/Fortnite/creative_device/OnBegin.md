# creative_device.OnBegin

> 要約: ゲーム体験の開始時に実行する処理を書くためにオーバーライドする。待機できる（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Override to add custom logic when the game experience begins.
OnBegin<native_callable><public>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: OnBegin の中（`Sleep(2.0)` の後）で `GetSimulationEntity[]` が成功し、後のケースで取り直した値と同じ（`sameAsCached=1`）。この検証のケースはすべて OnBegin から呼んでいる
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲーム体験の開始時に実行する処理を書くためにオーバーライドする。待機できる（`<suspends>`）。
onbegin_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.OnBegin()
```
