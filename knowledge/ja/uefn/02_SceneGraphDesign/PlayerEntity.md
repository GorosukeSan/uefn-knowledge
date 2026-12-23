# 人に物をくっつける

> 要約: playerにcomponentや子entityを足したのに何も起きない、リスポーンしたら付けた物が消えた、という場合の付け先の話です。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（playerに付かないこと、リスポーンでentityが替わること）。表のほかの行は片側だけ確認。サンプルコードは型チェックまでで、この形のままUEFNでは動かしていません

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# シーンに置いた entity に付ける。全員の頭上に明かりを付け続ける
head_lamp_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 150.0

    @editable
    CheckSeconds:float = 0.25

    var Lamps:[player]entity = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Refresh()
            Sleep(CheckSeconds)

    OnEndSimulation<override>():void =
        for (Lamp : Lamps):
            Lamp.RemoveFromParent()
        set Lamps = map{}
        (super:)OnEndSimulation()

    Refresh():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            var Next:[player]entity = map{}
            for (Player : Playspace.GetPlayers()):
                RefreshPlayer(Player)
                if (Lamp := Lamps[Player], set Next[Player] = Lamp):
            # 抜けた人の明かりを消す
            for (Player -> Lamp : Lamps, not Next[Player]):
                Lamp.RemoveFromParent()
            set Lamps = Next

    # 今の体に明かりが無ければ付ける。倒れている間は何もしない
    RefreshPlayer(Player:player):void =
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
            not HasLampOn[Player, Body]
        then:
            if (Old := Lamps[Player]):
                Old.RemoveFromParent()
            NewLamp := MakeLamp()
            Body.AddEntities(array{NewLamp})
            if (set Lamps[Player] = NewLamp):

    HasLampOn(Player:player, Body:entity)<decides><reads>:void =
        Lamps[Player].GetParent[] = Body

    MakeLamp():entity =
        Lamp := entity{}
        Offset := transform:
            Translation := vector3{Forward := 0.0, Left := 0.0, Up := HeightCentimeters}
        Lamp.AddComponents(array{transform_component{Entity := Lamp}, sphere_light_component{Entity := Lamp}})
        Lamp.SetLocalTransform(Offset)
        Lamp
```

全員の頭上に明かりを付けるcomponentです。付ける先はplayerではなく、キャラクターのentity（`GetFortCharacter[].GetEntity[]`）です。playerに`AddEntities`しても、エラーも出ずに無視されます。

キャラクターのentityは、リスポーンで別の物に替わります。そこで0.25秒ごとに今の体を取り直して、明かりの親が違っていたら付け直しています。古い明かりを自分で外さないと、古い体がシーンから消えるまでの約6秒間、2つ光り続けます。

倒れている間は`IsActive[]`が失敗するので、前の明かりをそのまま持っておきます。抜けた人の分は、次の確認で外します。

## 分かったこと

| やりたいこと | playerのentity | キャラクターのentity |
|---|---|---|
| `AddComponents`（自作のcomponent） | 付きません。`OnAddedToScene`も呼ばれません | 付きます。`OnSimulate`もtickも動きます |
| `AddEntities`（子entity） | 付きません。`GetParent[]`が失敗します | 付きます。瞬間移動にもついてきます |
| `AddTag` / `ContainsTag` / `RemoveTag` | 使えます | 使えます |
| `FindDescendantEntitiesWithTag`（simulation entityから） | 見つかりません | 見つかります |
| `GetGlobalTransform` | いつも原点 | キャラクターの位置 |
| `SetGlobalTransform` | 値は変わるけれど、キャラクターは動きません | 一瞬動いて、約1秒で戻ります。動かすなら`TeleportTo` |
| リスポーンの後 | 同じ物のまま。tagも残ります | 別のentity。tag・子・componentは付いていません |

playerからキャラクターへは`GetFortCharacter[].GetEntity[]`で進みます。逆は、キャラクターのentityの`possessable_component`にある`Agent?`です。キャラクターに付けた子からは、`FindAncestorComponents(possessable_component)`で同じ所に届きます。

player本人はsimulation entityの下にいません。そのため、下へ探したり`SendDown`したりする方法では届きません。NPCのagentも同じで、componentと子entityは付かず、tagは付きます。

### リスポーンで起きること
1. 倒れた直後は、古いentityがまだシーンにいます。`IsActive[]`は失敗します。
2. 約3.5〜3.8秒で復帰します。`fort_character`は同じ物のままで、`GetEntity[]`が新しいentityを返します。
3. `fort_character`のイベントの購読は、張り直さなくても続きます。
4. 古いentityは、復帰から約6秒間残ります。その間は、付けたcomponentも動き続けます。

倒れていない人に`agent.Respawn(transform)`を呼んだ場合は別です。entityは替わらず、付けた子もtagも残ります。

### どこに持たせるか
| 持たせたい物 | 置き場所 |
|---|---|
| リスポーンをまたぐ印 | playerのtag |
| その体だけの印・見た目 | キャラクターのentity。復帰のたびに付け直す |
| 人ごとの処理やデータ | 人ごとに自分で作ったentity（[PerPlayerEntityPattern](PerPlayerEntityPattern.md)） |

## 置き方
1. entityを1つシーンに置きます。
2. `head_lamp_component`を付けます。
3. 明かりの高さはHeightCentimetersで変えます。

## 「こうしたい」のとき

### リスポーンしても残る印を付けたい
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

vip_tag := class(tag){}

# player の entity に付けた tag は、リスポーンしても残る
vip_marker_component<public> := class<final_super>(component):
    var Keys:[player]tag_key = map{}

    MarkAsVip(Player:player):void =
        if (not IsVip[Player]):
            Key := Player.AddTag(vip_tag{})
            if (set Keys[Player] = Key) {}

    IsVip(Player:player)<decides><reads>:void =
        Player.ContainsTag[vip_tag]

    UnmarkVip(Player:player):void =
        if (Key := Keys[Player], Player.RemoveTag[Key]) {}
        Forget(Player)

    # 抜けた人の行も消す。PlayerRemovedEvent から呼ぶ
    Forget(Player:player):void =
        var Kept:[player]tag_key = map{}
        for (Other->Key : Keys, Other <> Player):
            if (set Kept[Other] = Key) {}
        set Keys = Kept
```

playerのentityに付けられるのはtagだけですが、そのぶんリスポーンしても残ります。「この人はVIP」のような印に向いています。

### 倒れたことに気づきたい
`fort_character`が前と違うかを比べるだけでは、復帰に気づけません。`IsActive[]`が一度失敗してから成功したか、`GetEntity[]`が前と違うentityを返したかで見ます。

## 気をつけること
- `AddEntities`は失敗を返しません。付いたかどうかは`GetParent[]`で確かめてください。
- 倒れている間も`GetFortCharacter[]`と`GetEntity[]`は成功して、古いentityを返します。
- entityは取っておかず、使うたびに`GetEntity[]`で取り直します。

## 確認したこと
- 確認済み（v44.10）: playerにcomponentと子entityが付かないこと。リスポーンでentityが替わり、`fort_character`は同じ物のままであること。
- 片側だけ確認（1人で1回）: 表のほかの行、秒数、NPCの場合、`agent.Respawn`の場合。
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: サンプルを組み立てた形のままでの動き（明かりの見え方を含む）、2人以上、ラウンドをまたいだとき、クラス変更でのリスポーン。

## 関連
- [CallOrder](CallOrder.md)
- [StandardEntities](StandardEntities.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [AddEntities](../../verse-api/Verse/entity/AddEntities.md)
- [fort_character.GetEntity](../../verse-api/Fortnite/fort_character/GetEntity.md)
