# loot_roll_calculator_fixed

> 要約: 1回の抽選で引く個数を、いつも同じ数にする型です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
[weighted_loot_pool](../weighted_loot_pool/README.md)を作るときに、`RollCalculator := loot_roll_calculator_fixed{Rolls := 3}`と入れると3個引きます。入れなければ1個です。

個数は「引く回数」なので、同じ物が重なることもあります。3種類を1つずつ出したいなら、各候補の`MaxSelectionCount`を`option{1}`にします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_roll_calculator` that returns the same number of selections for every `loot_context`.
loot_roll_calculator_fixed<public> := class<final>(loot_roll_calculator):
    @editable_number(int) {MinValue := option {0}}
    # The number of selections returned by `GetRollCount`.
    Rolls<public>:type {_X:int where 0 <= _X} = external {}

    # Returns `Rolls`, ignoring `Context`.
    GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Rolls` | `type {_X:int where 0 <= _X}` | 引く個数。0なら空の結果になります。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetRollCount` | `Rolls`をそのまま返します。 |
