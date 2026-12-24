# loot_weight_calculator

> 要約: 候補の出やすさを、抽選のたびに計算する型です。派生クラスの`GetWeight`に式を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
開けた人や試合の状況で確率を変えるときに使います。いつも同じでよければ[loot_weight_calculator_fixed](../loot_weight_calculator_fixed/README.md)で足ります。次の例は、負けているチームに良い物を出やすくします。

```verse
comeback_weight := class(loot_weight_calculator):
    Behind:score_board

    GetWeight<override>(Context:loot_context)<transacts>:float =
        if (Behind.IsLosing[Context]):
            5.0
        else:
            1.0
```

`score_board`は、負けているかを調べる自作のクラスです。0以下を返した候補は出ません。`Inf`を返すと必ず出るので、「10回外れたら確定」という天井も作れます。

重みは`SelectLoot`1回につき1度だけ計算されます。3個引く抽選の途中で値が変わることはありません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates the selection weight of a `weighted_loot_entry`.
# Override `GetWeight` in a subclass to vary an entry's weight based on the `loot_context`.
loot_weight_calculator<public> := class<abstract>:
    # Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
    # Entries with a weight of `0.0` or less are never selected.
    # An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
    GetWeight<public>(Context:loot_context)<transacts>:float
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetWeight` | この候補の重みを返します。 |
