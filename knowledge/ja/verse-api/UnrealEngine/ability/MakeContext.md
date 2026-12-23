# ability.MakeContext

> 要約: Use のたびに渡す context を作る（派生クラスで決める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
MakeContext<public>()<transacts>:context_type
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `派生クラスの MakeContext を直接呼ぶ` → `direct: instigator=none participants=0 targets=0 madeContexts=1`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

NewContext(Dash:ability(dash_context, dash_effect))<transacts>:dash_context =
    Dash.MakeContext()
```
