# tag

> 要約: tag の基底クラス（castable）。継承で階層を作り、親の型で検索すると子の tag も見つかる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# A base type used for tagging objects in order to hierarchically evaluate an objects classification.
tag<native><public> := class<abstract><castable>:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `tag として持った子クラスのインスタンスを親クラス・別クラスにキャスト` → `castToParent=ok castToOther=fail`
