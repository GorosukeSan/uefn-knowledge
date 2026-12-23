# fort_template_ability.OnRep_SpecHandle

> 要約: `SpecHandle`のレプリケーション時に呼ばれる通知関数。引数・戻り値はない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
OnRep_SpecHandle<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 実機の対象外（v44.00）: 複製の通知を受けるための内部用の関数で、ユーザーのコードから呼ぶ想定が無い。

## 仕様（宣言）
- `OnRep_SpecHandle` は `<native><public>():void`。`OnRep_` から始まる名前はレプリケーション通知の命名で、ユーザーのコードから呼ぶ想定はない（digest の名前から。実機では未確認）。<!-- extra -->
