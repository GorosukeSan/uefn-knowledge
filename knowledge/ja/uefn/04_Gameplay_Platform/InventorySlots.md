# 武器ホットバーの枠を増やしたい

> 要約: 持てる武器を5個より多くしたいときの`SetMaxSlots`と、画面に出る数・選べる数の違いをまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（v44.00。サンプルのコードそのものは型チェックまで）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Game }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 全員の武器ホットバーの枠を増やす
hotbar_size_component<public> := class<final_super>(component):

    @editable
    SlotCount:int = 8

    MaxTries:int = 20
    RetrySeconds:float = 0.5

    var Joined:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Subscription := Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
            set Joined = option{Subscription}

    OnSimulate<override>()<suspends>:void =
        # 購読する前からいた人
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        if (Subscription := Joined?):
            Subscription.Cancel()
        set Joined = false
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{ Apply(Player) }

    # 参加直後はホットバーが無いことがあるので、何回か試す
    Apply(Player:player)<suspends>:void =
        var Tries:int = 0
        loop:
            # 待っている間に抜けた人や、component が終わったあとは続けない
            if (Joined?, Player.IsActive[]) {}
            else:
                break
            Resized := ResizeHotbar(Player)
            set Tries += 1
            if (Resized? or Tries >= MaxTries):
                break
            Sleep(RetrySeconds)

    # ホットバーを見つけて変えられたら true
    ResizeHotbar(Player:player):logic =
        var Resized:logic = false
        for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Hotbar.SetMaxSlots(SlotCount)
            set Resized = true
        Resized
```

全員の武器ホットバーを8枠にするcomponentです。参加した直後はホットバーがまだ無いことを考えて、少し間をおいて何回か試しています。

先に知っておいてほしいのが、持てる数と画面で選べる数は別だということです。10枠にするとアサルトライフルは10個入りますが、画面に出て普通の操作で選べるのは5個までです。`held_item_template`は8個まで選べました。

## 置き方
1. レベルのentityを1つ選び、hotbar_size_componentを付けます。
2. SlotCountに枠の数を入れます。

## 分かったこと

### 持ち物としての枠
| 試したこと | 結果 |
|---|---|
| 何もしないときの`GetMaxSlots` | 5 |
| `SetMaxSlots`に6〜1000を入れる | そのまま読めました |
| `SetMaxSlots`に0や負の数を入れる | 0になりました |
| 10枠にして12回`AddItem` | 10個入り、11個目からはエラー |
| 20枠にして22回`AddItem` | 20個入り、21個目からはエラー |
| 10個入れてから6枠に減らす | 6個が残り、4個は地面に落ちました |

アイランド設定の「最大装備スロット」は0〜5までしか選べません。Verseの`SetMaxSlots`は、この範囲を超えられます。

### 画面に出る数と選べる数
| 持ち物（10個） | 画面の枠 | 数字キー | マウスホイール |
|---|---|---|---|
| アサルトライフル | 5 | 1〜5 | 1〜5個目、素手、1個目の順 |
| `held_item_template` | 8 | 1〜6 | 1〜8個目、素手、1個目の順 |

9個目と10個目は、どちらの場合も表示されず、選べませんでした。

## 「こうしたい」のとき

### 画面に出ない分を装備させたい
```verse
# 断片
for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
    Items := for (Item : Hotbar.Entity.GetEntities(), Part := Item.GetComponent[item_component]) { Part }
    if (Found := Items[Index]):
        Found.Equip()
```
通常の操作で選べない物は、Verseから`Equip`します。選ぶための画面は自分で作る必要があります。

## 気をつけること
- `SetMaxSlots`があるのは`fort_inventory_weapon_hotbar_component`だけです。ほかの種類のインベントリでは呼べません（V3506）。
- ホットバーはplayerのentityそのものではなく、その子孫にあります（[PlayerStandardInfo](PlayerStandardInfo.md)）。
- `GetMaxSlots`は失敗する可能性がある関数なので、`GetMaxSlots[]`と呼びます（`()`だとV3511）。
- 枠を減らすと、入りきらない分は地面に落ちます。どれから落ちるかは確かめていません。
- 復帰したあとに枠の数が残るかは、UEFNではまだ確認していません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 確認済み（v44.00実機）: 10枠と20枠に入る数、アサルトライフルの6個目以降が画面に出ず選べないこと、`held_item_template`は8個目まで画面に出て選べること。
- 片側だけ確認（v44.00実機）: 枠を減らすと落ちること。
- 未検証: サンプルの動き、種類を混ぜた場合、ほかの武器。

## 関連
- [PlayerStandardInfo](PlayerStandardInfo.md)
- [SetMaxSlots](../../verse-api/Fortnite/fort_inventory_weapon_hotbar_component/SetMaxSlots.md)
