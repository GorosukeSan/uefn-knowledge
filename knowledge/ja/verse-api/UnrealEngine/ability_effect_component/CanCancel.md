# ability_effect_component.CanCancel

> 要約: Cancel してよいなら成功（protected。派生クラスで override して断れる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CanCancel が失敗する component で Cancel` → `cancelWhenCanCancelFails=fail active=1 log=`
