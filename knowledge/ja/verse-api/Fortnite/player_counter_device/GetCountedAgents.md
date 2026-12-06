# player_counter_device.GetCountedAgents

> 要約: 数えている agent の一覧を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently counted by the device.
GetCountedAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → GetCountedAgents` → `length=1 firstIsPlayer=true`
