# ability_context
> 要約: 能力を1回使うときの「誰が、誰と、誰に」をまとめて渡すデータです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Abilities`

## 使いどころ
[ability](../ability/README.md)の`Use`に渡すと、効果の側では`ability_effect_component.Context`から読めます。効果の側が「使った人」を探し直さなくて済みます。

狙った場所や溜めた時間など、能力に特有の値も渡したいときは、派生クラスを作って足します。受け取る側はキャストして読みます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Abilities }

charge_context := class(ability_context):
    ChargeSeconds:float = 0.0

# 効果の側で、溜めた時間を読む。溜めて使う能力でなければ失敗する
GetChargeSeconds(Effect:ability_effect_component)<transacts><decides>:float =
    charge_context[Effect.Context?].ChargeSeconds
```

`Context`は効果が終わるまで残るので、途中で外れるかもしれない相手は、使う直前に`Targets`のentityがまだシーンにいるかを確かめます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Data passed on activation of an ability. Holds who fired, who helped, and what got hit.
# Subclass to provide specific context for custom ability effects
ability_context<native><public> := class<concrete>:
    var Instigator<native><public>:?entity = external {}

    var Participants<native><public>:[]entity = external {}

    var Targets<native><public>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Instigator` | `?entity` | 能力を使ったentity。 |
| `Participants` | `[]entity` | 手伝ったentity。 |
| `Targets` | `[]entity` | 効果を受けるentity。 |

## 関連
- [能力の組み立て](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
