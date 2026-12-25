# player

> 要約: 人が操作している参加者です。[agent](../agent/README.md)の一種で、NPCは含みません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
多くのイベントは、相手を`agent`で渡してきます。UIを出す、入力を受け取る、記録を残すといった、人だけにする処理では`player[Agent]`と書いて`player`に変換します。NPCなら失敗するので、そのまま見分けにも使えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 島に残る記録。キーはプレイヤー
var SavedOpenCount:weak_map(player, int) = map{}

# interactable_component と同じ entity に付ける
open_counter_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                # 人だけを数える
                if (Player := player[Agent]):
                    AddOpen(Player)

    AddOpen(Player:player):void =
        if:
            Player.IsActive[]
            NewCount := (SavedOpenCount[Player] or 0) + 1
            set SavedOpenCount[Player] = NewCount
        then:
            Print("opened {NewCount} times")
```

記録を`weak_map(player, …)`に残すときは、読み書きのたびに`IsActive[]`を確かめます。抜けた人の`player`をキーにすると、失敗ではなく実行時エラーになって、処理が止まってしまうためです。待ったあとは、同じ人でも確かめ直します。この`weak_map`は島のセーブデータになり、公開したあとでは消せないので、形を決めてから作ります（[セーブデータの作り方](../../../uefn/01_VerseLanguage/SaveDataPatterns.md)）。

## 動きと注意点
`IsActive[]`は、抜けた瞬間に失敗へ変わるわけではありません。[PlayerRemovedEvent](../../Fortnite/fort_playspace/PlayerRemovedEvent.md)が届いた時点では、抜けた人でもまだ成功します（v44.10）。今いるかどうかは、`GetPlayers()`の一覧に入っているかを`GetPlayers().Find[Player]`で調べます。退出の片付けも、こちらで分けます。

`player`は[entity](../entity/README.md)でもありますが、物を付ける先にはなりません。`AddComponents`も`AddEntities`も、エラーを出さずに無視されます（v44.10）。頭の上に明かりを付けるなら、キャラクターの`entity`に付けます（[人に物をくっつける](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

`AddTag`は使えます。キャラクターの`entity`と違ってリスポーンしても替わらないので、「この人は鍵を持っている」のような印は`player`に付けると残ります。

画面のどこに見えているかを調べるには、[ProjectWorldToViewport](ProjectWorldToViewport.md)を使います。

## 宣言
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
    # Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
    IsActive<native><public>()<decides><reads>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsActive` | `weak_map(player, …)`のキーに使えるときに成功します。抜けた瞬間は、まだ成功します |
| [ProjectWorldToViewport](ProjectWorldToViewport.md)（拡張） | ワールドの点が画面のどこに見えるかを返します |
| `DeprojectViewportToWorld`（拡張） | 画面の点から奥へ向かう線の、始点と向きを返します |
