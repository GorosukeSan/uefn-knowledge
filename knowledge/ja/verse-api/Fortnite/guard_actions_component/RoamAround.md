# guard_actions_component.RoamAround

> 要約: 現在位置の周辺をうろつく。完了まで待機する（`<suspends>`）。`?MovementType`で移動方法を指定できる。結果は`result(void, ai_action_error_type)`で返る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere.
RoamAround<native><public>(?MovementType:movement_type = external {})<suspends>:result(void, ai_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 注意点
- 半径は`Tether`で指定する。指定しない場合、ガードはどこへでも歩き回る。
