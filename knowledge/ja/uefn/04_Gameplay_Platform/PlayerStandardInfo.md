# プレイヤーに最初から付いているentityとcomponent

> 要約: 走る速さやジャンプを変えたいのに、どのentityのどのcomponentを触ればいいか分からない、というときの一覧です。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（木の形。既定値は1回の確認で、サンプルのコードそのものは型チェックまで）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# プレイヤーとキャラクターのentityの木をログに出す
player_dump_component<public> := class<final_super>(component):

    # キャラクターが出るまで待つ
    @editable
    StartDelaySeconds:float = 3.0

    # 一度に出しすぎると捨てられるので間をあける
    @editable
    LineIntervalSeconds:float = 0.1

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                DumpPlayer(Player)

    DumpPlayer(Player:player)<suspends>:void =
        DumpEntity(Player, "player")
        if (Body := Player.GetFortCharacter[].GetEntity[]):
            DumpEntity(Body, "body")

    DumpEntity(Target:entity, Path:string)<suspends>:void =
        Print("{Path} " + ToDiagnostic(Target))
        for (Part : Target.GetComponents()):
            Print("{Path} - " + ToDiagnostic(Part))
            Sleep(LineIntervalSeconds)
        Children := for (Child : Target.GetEntities()) { Child }
        for (Index -> Child : Children):
            DumpEntity(Child, "{Path}.{Index}")
```

playerのentityと、キャラクターのentityの下にある物を、全部ログに出すcomponentです。`ToDiagnostic`は、どんな値でも本当の型名を表示してくれるので、何が付いているかを調べるのに便利です。

一度にたくさん`Print`すると後の行が捨てられるので、`Sleep`をはさんでいます。500行ほどを1フレームで出したときに起きました。

## 置き方
1. レベルのentityを1つ選び、player_dump_componentを付けます。
2. セッションを始めて、ログを読みます。

## 分かったこと

### 全体の形
```
player（entity）
├ replication_component・camera_director_component・possessor_component
└ InventoryRoot（inventory_component・transform_component）
   ├ 編集ツール 1個／建築パーツ 4個／収集ツール 1個
   └ 武器ホットバー・通貨・資源・弾薬・罠などは空

キャラクターのentity（playerの子ではなく、ラウンドのentityの下）
└ component 20個、子entity 0個
```

playerとキャラクターは別の木にいます。キャラクターのentityから親をたどっても、playerには着きません。`possessable_component`の`Agent?`で戻ります。また、playerのentityには`transform_component`がありません。

インベントリは、編集・建築・収集・武器・通貨・資源・弾薬・罠などの種類ごとに、InventoryRootの下に並んでいます。標準のアイテムには`item_component`・`description_component`・`rarity_component`が付いていました。

### キャラクターのcomponentと既定値
| component | 既定の値 |
|---|---|
| `fort_locomotion_component` | WalkSpeed 200、JogSpeed 350、RunSpeed 550、Acceleration 700、AirControl 0.95 |
| `fort_sprint_component` | SprintSpeed 770、SprintAcceleration 700、SprintEnergyCost 15 |
| `fort_jump_component` | JumpVelocity 550、JumpChainInterval 1.0 |
| `fort_crouch_component` | CrouchWalkSpeed 200、CrouchJogSpeed 225、CrouchRunSpeed 250 |
| `fort_slide_component` | MaxSlideSpeed 1200 |
| `fort_swim_component` | SwimSpeed 300 |
| `fort_mantle_component` | MinLedgeHeight 245 |
| `fort_boosted_jump_component` | VerticalVelocity 80、HorizontalVelocity 1024 |
| `fort_glide_component` | MaxLateralSpeed 1800、TerminalVelocity 500、AutoDeployHeight 3500 |
| `fort_skydive_component` | MaxAcceleration 4096 |
| `fort_down_but_not_out_component` | MaxSpeed 168、TimeToRevive 10 |

ほかに`fort_hurdle_component`・`fort_strafe_component`・`health_component`・`possessable_component`・`transform_component`・`description_component`・`icon_component`などが付いています。速さはcm/秒、高さはcmです。値はアイランド設定で変わる可能性があります。

`fort_character`の値は、体力100/100、シールド0/100、`GetMass()`が91.77でした。

## 「こうしたい」のとき

### 走る速さを変えたい
```verse
# 断片
if (Body := Player.GetFortCharacter[].GetEntity[], Locomotion := Body.GetComponent[fort_locomotion_component]):
    Locomotion.SetRunSpeed(700.0)
```
変えた値は、復帰すると元に戻ります。キャラクターのentityが別の物になるので、復帰のたびに付け直してください（[PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)）。

## 気をつけること
- digestに載っていない型のcomponentもあります。`ToDiagnostic`で名前は分かりますが、Verseからは指定できません。
- `ToDiagnostic`の結果は表示専用で、文字列として受け取ることはできません。
- v43.12では、移動のcomponentはキャラクターのentityに付いていませんでした。版で変わる所なので、更新したら確かめ直すのがオススメです。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 確認済み（v44.10実機、別の2回のセッション）: 木の形、型名。
- 片側だけ確認: 既定値（1回）。
- 未検証: サンプルの動き、値を変えたときの実際の速さや高さ、アイランド設定を変えた場合、2人目以降。

## 関連
- [PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)
- [StandardEntities](../02_SceneGraphDesign/StandardEntities.md)
- [InventorySlots](InventorySlots.md)
