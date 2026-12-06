# rng_device.Activate

> 要約: *Value Limit 1* と *Value Limit 2* の間で乱数を生成する。*Winning Value* 以上なら `WinEvent`、未満なら `LoseEvent`、最小値なら `RolledMinEvent`、最大値なら `RolledMaxEvent` が発火し、`Agent` はロールイベントのインスティゲーターとして使われる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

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
