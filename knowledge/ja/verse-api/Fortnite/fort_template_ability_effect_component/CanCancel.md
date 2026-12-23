# fort_template_ability_effect_component.CanCancel

> 要約: `cancel_reason`を受け取り、アビリティをキャンセルできるかを判定するオーバーライド。キャンセル可能なら成功し、不可なら失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `派生した template component に差し替えた効果: Use → SendDown(scene_event) → Cancel → CanCancel・OnReceive が呼ばれたか` → `used=0 active=0 cancel=0 active=0 log=[]`
- 確認済み（v44.00 実機、上書きした関数の記録と、ActiveEffects が 1 → 0 になったこと）: `5 秒の span を持つ能力に派生 component を付けて Use → SendDown → Cancel` → Use 成功・ActiveEffects 1 → 呼ばれた順は OnReceive → CanCancel、Cancel 成功・ActiveEffects 0
