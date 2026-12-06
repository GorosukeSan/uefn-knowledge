# fort_team_collection.AddToTeam

> 要約: `InAgent`を`InTeam`に追加する。`InTeam`がこの`fort_team_collection`に含まれない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Teams`

## 宣言
```verse
# Adds `InAgent` to `InTeam`.
# Fails if `InTeam` is not part of the `fort_team_collection`.
AddToTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `今のチームへ AddToTeam / 別のチームへ AddToTeam → 戻す` → `sameTeam=ok other=moved back=ok`
