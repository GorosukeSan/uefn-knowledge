# array

> 要約: 同じ型の値を順番に並べた配列に、探す・取り出す・入れる・外す・置き換える関数をまとめたページです。`[]int`のような配列型の値から、そのまま呼べます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
参加者の順番、手持ちの一覧、巡回する地点のように、順番のある物を扱うときに使います。名前や`player`から値を引きたいなら、`map`の方が向いています。

ここにある関数は、どれも元の配列を書き換えません。変えた後の新しい配列を返すので、`var`へ入れ直して初めて中身が変わります。

## 使い方
順番待ちの列に並び、先頭から呼び出し、途中で抜けられるようにしたデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

waiting_line_device := class(creative_device):

    @editable
    JoinButton:button_device = button_device{}

    @editable
    LeaveButton:button_device = button_device{}

    # 係の人が押すと、先頭の人を呼ぶ
    @editable
    NextButton:button_device = button_device{}

    @editable
    Entrance:teleporter_device = teleporter_device{}

    var Waiting:[]agent = array{}

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnJoin)
        LeaveButton.InteractedWithEvent.Subscribe(OnLeave)
        NextButton.InteractedWithEvent.Subscribe(OnNext)
        GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    # まだ並んでいない人だけ、末尾に足す
    OnJoin(Agent:agent):void =
        if (not Waiting.Find[Agent]):
            set Waiting += array{Agent}

    OnLeave(Agent:agent):void =
        if (Rest := Waiting.RemoveFirstElement[Agent]):
            set Waiting = Rest

    # 並んだままゲームを抜けた人も外す
    OnPlayerRemoved(Player:player):void =
        if (not GetPlayspace().GetPlayers().Find[Player]):
            OnLeave(Player)

    OnNext(Staff:agent):void =
        if (First := Waiting[0], Rest := Waiting.RemoveElement[0]):
            set Waiting = Rest
            Entrance.Teleport(First)
```

`set Waiting = Rest`のように入れ直している所が大事です。`Waiting.RemoveFirstElement[Agent]`だけを書いても、列は短くなりません。

## 番号で外すか、値で外すか
| やりたいこと | 関数 |
| --- | --- |
| 何番目かが分かっている | `RemoveElement[番号]` |
| 値が分かっていて、1つだけ外す | `RemoveFirstElement[値]` |
| 同じ値を全部外す | `RemoveAllElements(値)` |
| 続いた範囲をまとめて外す | `Remove[始まり, 終わり]` |

`[]int`では番号も値も`int`なので、`RemoveElement[3]`が「3番目」か「値の3」かを取り違えやすくなります。`RemoveElement`は番号です。条件で外すなら、`for (X : Items, X.Score > 0) { X }`のように、残す物を集める書き方もできます。

## 範囲と失敗
番号は0から始まり、範囲の終わりは含みません。`array{10, 20, 30, 20}.Slice[1, 3]`は`array{20, 30}`です。

| 関数 | 成功する範囲 |
| --- | --- |
| `Items[番号]`、`RemoveElement`、`ReplaceElement` | 0から`Length - 1`まで |
| `Insert` | 0から`Length`まで。`Length`なら末尾に入る |
| `Slice`、`Remove` | 0 ≦ 始まり ≦ 終わり ≦ `Length` |
| `Last[]` | 1つ以上あるとき |

`Last[]`は配列の最後の要素を返す関数です。負の番号で末尾から数える書き方はできず、失敗します。末尾が欲しいときは`Last[]`、後ろから2番目なら`Last[1]`です。この関数はv43.00からあります。

範囲を外れると、切り詰められずに失敗します。「最大3件」のように個数が足りないかもしれない場合は、`Items.Slice[0, Min(3, Items.Length)]`と書いてください。

## 動きと注意点
- `Find`のように値を比べる関数は、`=`で比べられる型でだけ使えます。`agent`や`<unique>`のクラスは使え、普通のクラスは使えません。
- `ReplaceAll`は1つの値ではなく、続いた並びを置き換えます。`array{1, 2, 3, 1, 2}`の`array{1, 2}`を`array{9}`にすると、`array{9, 3, 9}`になります。これだけは`<transacts>`です。
- 1つ足すだけなら`set Items += array{Value}`と書けます。

## 宣言
```verse
# Returns the first index whose element in `Input` equals `ElementToFind`.
# Fails if ElementToFind does not exist in the array.
(Input:[]t where t:subtype(comparable)).Find<public>(ElementToFind:t)<computes><decides>:int = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the last element in `Input` if one exists.
# Fails if `Input.Length = 0`.
(Input:[]t where t:type).Last<public>()<computes><decides>:t = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the element at the position `OffsetFromLast` before the last element of `Input`.
# Fails if Input.Length <= OffsetFromLast, or if OffsetFromLast is negative.
(Input:[]t where t:type).Last<public>(OffsetFromLast:int)<computes><decides>:t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Fails unless `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `Input.Length-1`.
# Succeeds if `0 <= StartIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `InsertionIndex`.
(Input:[]t where t:type).Insert<public>(InsertionIndex:int, ElementsToInsert:[]t)<computes><decides>:[]t = external {}

# Makes an `array` by removing the element at `IndexToRemove` from `Input`.
# Succeeds if `0 <= IndexToRemove <= Input.Length-1`.
(Input:[]t where t:type).RemoveElement<public>(IndexToRemove:int)<computes><decides>:[]t = external {}

# Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`.
# Fails if `Input` did not contain any instances of `ElementToRemove`.
(Input:[]t where t:subtype(comparable)).RemoveFirstElement<public>(ElementToRemove:t)<computes><decides>:[]t = external {}

# Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`.
(Input:[]t where t:subtype(comparable)).RemoveAllElements<public>(ElementToRemove:t)<computes>:[]t = external {}

# Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Succeeds if `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Remove<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`.
# Succeeds if `0 <= IndexToReplace <= Input.Length-1`.
(Input:[]t where t:type).ReplaceElement<public>(IndexToReplace:int, ElementToReplaceWith:t)<computes><decides>:[]t = external {}

# Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` in `Input`.
# Fails if `Input` did not contain any instances of `ElementToReplace`.
(Input:[]t where t:subtype(comparable)).ReplaceFirstElement<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes><decides>:[]t = external {}

# Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`.
(Input:[]t where t:subtype(comparable)).ReplaceAllElements<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes>:[]t = external {}

# Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`.
# When there are multiple overlapping instances of `ElementsToReplace` in `Input`, only the position with the lowest index is replaced.
(Input:[]t where t:subtype(comparable)).ReplaceAll<public>(ElementsToReplace:[]t, Replacement:[]t)<transacts>:[]t = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Find` | 同じ値が最初に出てくる番号を返す。無ければ失敗する。 |
| `Last` | 最後の要素を取り出す。番号を渡すと、末尾から数えた要素を返す。 |
| `Slice` | 続いた範囲を取り出す。終わりを省くと最後まで。 |
| `Insert` | 指定した番号の前へ、別の配列の中身を入れる。 |
| `RemoveElement`、`RemoveFirstElement`、`RemoveAllElements`、`Remove` | 番号・最初の一致・全部の一致・範囲で外す。 |
| `ReplaceElement`、`ReplaceFirstElement`、`ReplaceAllElements` | 番号・最初の一致・全部の一致を、別の値にする。 |
| `ReplaceAll` | 続いた並びを、別の並びにする。 |

## 関連
- [言語としてのarray](../../../verse-language/array.md)
- [learn: 要素の追加と削除](https://learn.gorosuke.net/useful-api/array/add-remove/)
