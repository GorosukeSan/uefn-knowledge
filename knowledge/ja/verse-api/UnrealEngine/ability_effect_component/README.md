# ability_effect_component
> 要約: 効果のentityに付いて、始まり・終わり・取り消しを受け持つcomponentです。派生クラスに、効果の中身を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Abilities`

## 使い方
5秒間続き、本人が取り消したときだけ途中で止まる効果です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 本人がやめたときの理由
player_stop := class(cancel_reason){}

glow_effect_component := class<final_super>(ability_effect_component):
    @editable
    Lifetime:float = 5.0

    OnSimulate<override>()<suspends>:void =
        Sleep(Lifetime)
        EndUse(false)

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        player_stop[Reason]

    OnBeginUse<override>()<transacts>:void =
        Print("光り始めた")

    OnEndUse<override>(Reason:?cancel_reason)<transacts>:void =
        # どの終わり方でも、ここで元に戻す
        Print("元に戻した")
```

時間切れなど、自分で終わらせるときは`EndUse(false)`を呼びます。外から止めたいときは`Cancel[理由]`で、こちらは`CanCancel`が断ると失敗します。

## 動きと注意点
### 始まりと終わりの順番
発動すると`OnBeginUse`、取り消すと`CanCancel` → `OnEndUse(理由)`の順に呼ばれます。`EndUse(false)`で終えると、`OnEndUse`の理由は`false`です。効果のentityが`RemoveFromParent`で外されたときも、理由付きで`OnEndUse`が呼ばれました（v44.00）。

どの終わり方でも`OnEndUse`を通るので、速さを戻す、エフェクトを消すといった後片付けは、すべてここに書きます。

### 呼ばれないとき
効果のentityに付けたのに何も起きないなら、デフォルトのcomponentが残っています。外してから付ける手順は[ability_effect](../ability_effect/README.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
    OnBeginUse<native_callable><protected>()<transacts>:void = external {}

    OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void

    EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}

    Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}

    CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}

    var<protected> Context<native><public>:?ability_context = external {}

    var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Context` | `?ability_context` | 発動のときに渡されたデータ。発動していなければ`false`。 |
| `Ability` | `?ability(ability_context, ability_effect)` | この効果を作った能力。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginUse` | 効果が始まったときに呼ばれる。派生クラスでオーバーライドする。 |
| `OnEndUse` | 効果が終わったときに、理由と一緒に呼ばれる。派生クラスでオーバーライドする。 |
| `EndUse` | 効果を終える。派生クラスの中から呼ぶ。 |
| `Cancel` | 理由を付けて外から止める。断られたら失敗する。 |
| `CanCancel` | 取り消してよければ成功する。オーバーライドして条件を決める。 |

## 関連
- [能力の組み立て](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
