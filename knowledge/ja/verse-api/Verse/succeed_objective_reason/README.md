# succeed_objective_reason
> 要約: 目標を達成して終わった、という理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
`Goal.Complete(succeed_objective_reason{})`のように、[objective](../objective/README.md)や[quest](../quest/README.md)を終えるときに渡します。受け取る側では`succeed_objective_reason[Data.Reason]`が成功するかで見分けます。

`basic_quest`が報酬を配るのは、この理由で終わったときだけです。受け取る側の例は[complete_objective_reason](../complete_objective_reason/README.md)にあります。

## 宣言
```verse
# The objective's work was accomplished.
succeed_objective_reason<native><public> := class(complete_objective_reason):
```

## 関連
- [complete_objective_reason](../complete_objective_reason/README.md)
- [fail_objective_reason](../fail_objective_reason/README.md)
