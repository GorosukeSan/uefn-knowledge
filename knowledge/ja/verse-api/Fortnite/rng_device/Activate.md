# rng_device.Activate

> 要約: *Value Limit 1* と *Value Limit 2* の間で乱数を生成する。*Winning Value* 以上なら `WinEvent`、未満なら `LoseEvent`、最小値なら `RolledMinEvent`、最大値なら `RolledMaxEvent` が発火し、`Agent` はロールイベントのインスティゲーターとして使われる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
# * `Agent` is used as the Instigator of the roll event.
Activate<public>(Agent:agent):void = external {}

# Randomly roll a number within the configured min + max value range.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
Activate<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Win / Lose / RolledMax / RolledMin を Subscribe → Activate(P) を 10 回（各 0.6 秒）→ 回数 → Disable 中に 3 回 → Enable → Cancel` → `10x win=1 lose=1 max=0 min=1 | disabled3x win=0 lose=0 | activate+cancel win=0 lose=0`
- 片側だけ確認（v44.00 実機）: 既定の設定では 0.6 秒おきに 10 回 Activate しても結果のイベントは 2 回（Win 1・Lose 1）だけだった。数字が回っている間の Activate は無視されるとみられる（回る時間の設定は未確認）
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Activate × 3（3 秒おき）→ Activate の直後に Cancel → Disable → Activate → Enable → Activate。イベントの累計` → `| roll1: win=0 lose=1 max=0 min=0 | roll2: win=0 lose=1 max=0 min=0 | roll3: win=0 lose=2 max=0 min=1 | rollCancel: win=0 lose=2 max=0 min=1 | off: win=0 lose=2 max=0 min=1 | on: win=0 lose=3 max=0 min=2 `
- 片側だけ確認（v44.00 実機）: 結果のイベントは Activate から 3 秒より遅れて届くことがある。最小が出ると LoseEvent と RolledMinEvent の両方が出る。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:rng_device = rng_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を起点に乱数を振る。
        Device.Activate(Agent)
```
