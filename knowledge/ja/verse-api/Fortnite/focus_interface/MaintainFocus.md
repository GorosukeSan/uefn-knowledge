# focus_interface.MaintainFocus

> 要約: 指定した位置を向き続ける。中断されない限り終了しない（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.Focus` instead."}
# Look At specified location. Will never complete unless interrupted.
MaintainFocus<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<suspends>:void

@deprecated {Message := "Use `npc_actions_component.Focus` instead."}
# Look At specified Agent. Will never complete unless interrupted.
MaintainFocus<public>(Agent:agent)<suspends>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@deprecated {Message := "Use `npc_actions_component.Focus` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AI スポナー（既定）の NPC でプレイヤーに MaintainFocus` → 2 秒では返らず続いた。前方向とプレイヤー方向の内積は -0.95 → 1.00（プレイヤーの方を向いた）

## 注意点
- 非推奨。`npc_actions_component.Focus` を使う
