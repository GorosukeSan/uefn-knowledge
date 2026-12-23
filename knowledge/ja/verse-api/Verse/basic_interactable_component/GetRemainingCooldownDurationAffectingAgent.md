# basic_interactable_component.GetRemainingCooldownDurationAffectingAgent

> 要約: その agent に効いている残りクールダウン秒（全体・個人の長い方）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
GetRemainingCooldownDurationAffectingAgent<native><public>(Agent:agent):float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Cooldown 5 秒の component で Start→Succeed の前後` → `before=0.000000 afterSucceed=0.000000`
- 片側だけ確認（v44.00 実機）: `全体クールダウン 5 秒で Start（即成功）の前後と CanInteract` → `before=0.000000 afterSuccess=4.899813 canInteract=fail started=1 succeeded=1 canceled=0`

## 仕様
- 戻り値は `float`。クールダウンが無い・終わっているときは 0（UEFN 実機の記録: Start 前は `0.000000`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# クールダウンが明けるまで待つ
WaitCooldown(C:basic_interactable_component, A:agent)<suspends>:void =
    loop:
        R := C.GetRemainingCooldownDurationAffectingAgent(A)
        if (R <= 0.0):
            break
        Sleep(R)
```
