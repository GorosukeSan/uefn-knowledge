# fort_template_ability_effect_component.OnReceive

> 要約: fort_template_ability_effect_component.OnReceive
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `5 秒の span を持つ能力に派生 component を付けて Use → SendDown → Cancel` → Use 成功・ActiveEffects 1 → 呼ばれた順は OnReceive → CanCancel、Cancel 成功・ActiveEffects 0
