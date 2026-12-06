# switch_device.GetCurrentResetTime

> 要約: 状態が戻るまでの残り秒数を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the time, in seconds, before the switch will reset itself to default.
# Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer.
GetCurrentResetTime<public>():float = external {}

# Returns the time, in seconds, before the switch will reset itself to default for *Agent*.
# Returns -1.0 if there is no active reset timer.
GetCurrentResetTime<public>(Agent:agent):float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetStateResetTime(3) → オンにして 0.5 秒後の GetCurrentResetTime` → `idle=-1.000000 0.5sAfterOn=2.499093 agent=2.499093`

## 注意点
- オンになっていないときは -1.0 を返した。
