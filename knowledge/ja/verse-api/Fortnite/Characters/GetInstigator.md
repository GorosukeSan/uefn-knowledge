# Characters.GetInstigator

> 要約: `InAgent` の `game_action_instigator` インターフェースを返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetInstigator(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetInstigator → GetInstigatorAgent が同じプレイヤーか` → `back=same`
