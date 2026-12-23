# 能力（ability）の組み立て: 発動・効果・取り消しを分ける

> 要約: `ability`で一定時間の回復やダメージを作りたいのに、取り消しや後片付けがこんがらがる、というときの分け方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（サンプルは型チェックまで。通しの実機確認は無い。節ごとの内訳は「確認したこと」）

`/UnrealEngine.com/Abilities`の`ability`を使って、回復やダメージのような効果を作る話です。

発動、時間切れ、手動の取り消しを1つのデバイスでまとめて管理すると、今どの効果が動いているかを探す処理が増えていきます。さらに、`Use`で作られた効果のentityは、誰かが外さないと残ったままになります。

そこで、発動と取り消しはscene_eventで送ります。効果は1つのentityとして子に付けて、終わったら外してあげます。

## 組み立て方

### 1. 役割を4つに分ける
| 役割 | 型 | すること |
|---|---|---|
| 合図 | `scene_event`の派生 | 発動と取り消しを、キャラクターのentityへ`SendDown`で送ります |
| 能力 | `ability(context, effect)`の派生 | 使えるか（`CanUse`）、渡す値（`MakeContext`）、出す効果（`MakeAbility`）を決めます |
| 効果 | `ability_effect_component`の派生 | 効果の中身、長さ、取り消しを受けるか（`CanCancel`）を持ちます |
| 追跡 | 自作のcomponent | 合図で`Use`を呼び、`EndUseEvent`を待って効果のentityを外します |

```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

activate_heal_event := class(scene_event):
    Instigator:player

cancel_heal_event := class(scene_event):
    Reason:cancel_reason

player_cancel := class(cancel_reason){}

heal_context := class(ability_context){}

# 効果 prefab の entity に付ける。効果の中身と、終わり方だけを持つ
heal_effect_component := class<final_super>(ability_effect_component):
    @editable
    Interval:float = 1.0
    @editable
    Amount:float = 1.0
    @editable
    Lifetime:float = 5.0

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        player_cancel[Reason]

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := cancel_heal_event[SceneEvent], Cancel[Event.Reason]):
            return false
        (super:)OnReceive(SceneEvent)

    OnSimulate<override>()<suspends>:void =
        race:
            Sleep(Lifetime)
            loop:
                Sleep(Interval)
                HealTargets()
        EndUse(false)

    HealTargets():void =
        if (ValidContext := Context?):
            for (Target : ValidContext.Targets, Component : Target.GetComponents(), Character := fort_character[Component]):
                Character.Heal(Amount)

heal_ability := class(ability(heal_context, ability_effect)):
    EffectPrefab:concrete_subtype(ability_effect)

    CanUse<override>(Parent:entity, InContext:heal_context)<decides><reads>:void =
        ActiveEffects.Length = 0

    MakeContext<override>()<transacts>:heal_context = heal_context{}
    MakeAbility<override>()<transacts>:ability_effect = EffectPrefab{}

# キャラクターの entity の子に付ける。合図を受けて発動し、終わった効果を外す
ability_tracker_component := class<final_super>(component):
    HealAbility:heal_ability

    OnSimulate<override>()<suspends>:void =
        loop:
            EffectEntity := HealAbility.EndUseEvent.Await()
            EffectEntity.RemoveFromParent()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := activate_heal_event[SceneEvent]):
            Activate(Event.Instigator)
            return true
        (super:)OnReceive(SceneEvent)

    Activate(Instigator:player):void =
        if (CharacterEntity := Instigator.GetFortCharacter[].GetEntity[]):
            NewContext := heal_context:
                Instigator := option{Instigator}
                Targets := array{CharacterEntity}
            HealAbility.Use(CharacterEntity, NewContext)
```
（型チェック済み・v44.00）

回復の効果を作るサンプルです。送る側は、キャラクターのentityを取って`SendDown(activate_heal_event{Instigator := Player})`や`SendDown(cancel_heal_event{Reason := player_cancel{}})`を呼びます。

`Use`は、`MakeAbility`で作った効果のentityを、渡したentityの子に入れます。そのため親へ`SendDown`すれば、動いている効果にも取り消しが届き、子を探す処理はいらないはずです。こちらはまだ確認していません。

取り消しの理由は`cancel_reason`の派生で分けます。どの理由なら止まるのかは、`CanCancel`に書いてあげます。

二重の発動は、`CanUse`の`ActiveEffects.Length = 0`で防ぎます。ただ、効果componentを2のやり方で差し替えると、`Use`のあとも`ActiveEffects`が0のままだった記録があります。使う前に数が増えるか確かめて、増えない場合は追跡のcomponentに「動作中」を持たせましょう。

掛け直したいときは、先に取り消しを送ってから発動を送ります。

`heal_effect_component`が効果のentityで動くようにするには、次の2が必要です。また、`ability_tracker_component`をキャラクターに付ける部分は、サンプルに入っていません。`HealAbility`（`EffectPrefab`を指定した`heal_ability`）を持たせて生成してください。

### 2. 自作の効果componentが動かないときは、既定のcomponentを外す
`ability_effect`は、はじめから既定の`ability_effect_component`を持っています。外さないまま自作のものを`AddComponents`しても付かず、`OnBeginUse`も呼ばれません。

既定の`AbilityComponent`を`RemoveFromEntity()`してから、自作のものを`AddComponents`してあげます。そうすると、`Use`で`OnBeginUse`が、`Cancel[...]`で`CanCancel` → `OnEndUse`の順に呼ばれます。

注意したいのは、付け直したあとも、フィールドの`AbilityComponent`は外した既定のcomponentを指したままになることです。自作のものは`GetComponent[自作の型]`で取ってください。

効果をプレハブで作り、`concrete_subtype(ability_effect)`で渡して差し替える形は、まだ確認していません。

### 3. 標準の状態異常（アイスなど）
効果が付く条件は「対象のentityの子であること」のようです。範囲に入っている間だけ子に付ける、という使い方が考えられます。

持続時間（`StatusEffectDuration`）を0にすると永続になる、という報告もあります。ただし、digestにあるのは「最小0」だけで意味の説明はありません。ここはまだ確認していないので、止める手段を用意してから使ってください。

テンプレート能力（`template_ability`）をアイテムに載せる手順は、[04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)の11を見てください。

## やりがちな失敗
`Use`しただけで`EndUseEvent`を待たないと、終わった効果のentityが残ってしまいます。持続時間0の効果を、外す手段を決めないまま付けてしまうのも困りものです。

## 確認したこと
- 型チェック済み（v44.00）: 1のサンプルコード。通しの実機確認はしていません。
- 確認済み（v44.00）: 既定のcomponentを外してから自作のものを付けると、`OnBeginUse`、`CanCancel`、`OnEndUse`が呼ばれること。
- 片側だけ確認（v44.00）: 外さないと自作のcomponentが付かないこと、付け直したあとのフィールドが指す先、`ActiveEffects`が0のままになること。
- 未検証: 親への`SendDown`で、動いている効果にも取り消しが届くこと。プレハブで渡す形の差し替え。
- 未検証: 3の標準の状態異常の内容（2026-08の投稿時点の情報です）。持続時間の意味は、digestにも説明がありません。

## 関連
- [04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [SceneEventRouting](SceneEventRouting.md)
