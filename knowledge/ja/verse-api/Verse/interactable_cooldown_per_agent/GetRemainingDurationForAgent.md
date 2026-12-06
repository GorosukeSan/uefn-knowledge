# interactable_cooldown_per_agent.GetRemainingDurationForAgent

> 要約: その agent の個人クールダウンの残り秒。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
GetRemainingDurationForAgent<final><native><public>(Agent:agent)<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `個人クールダウン 4 秒で Start→Succeed の前後と 1 秒後` → `before=0.000000 afterSucceed=0.000000 after1s=0.000000`
- 片側だけ確認（v44.00 実機）: `個人クールダウン 4 秒で Start（即成功）の前後と 1 秒後` → `before=0.000000 afterSuccess=3.899819 after1s=2.897995 started=1 succeeded=1 canceled=0`
