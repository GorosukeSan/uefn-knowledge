# ability.CanUse

> 要約: Use できるなら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `使う前 / 使っている間の CanUse` → `fresh=ok whileActive=ok active=1`
- 片側だけ確認（v44.00 実機）: `別の状態: Use を 3 回重ねて ActiveEffects を増やした後（同じ親と別の親）の CanUse` → `fresh=ok | Use x3: first=some second=some third=some active=3 canUse same parent=ok other parent=ok`
- 片側だけ確認（v44.00 実機）: `往復: 効果 entity を RemoveFromParent して ActiveEffects が 0 に戻った後の CanUse と、もう一度 Use` → `while active=1 | effect entity removed: active=1 canUse=ok | Use again=some active=1`

## 注意点
- Use 中（ActiveEffects が 1 のとき）でも CanUse は成功する。

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

CanDash(Dash:ability(dash_context, dash_effect), User:entity, Context:dash_context)<reads>:logic =
    # 使える状態か事前に確かめる
    if (Dash.CanUse[User, Context]):
        true
    else:
        false
```
