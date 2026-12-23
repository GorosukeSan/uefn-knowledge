# 1日1回だけのログインボーナス（日本時間）

> 要約: 日本時間の0時で切り替わる、1人1日1回の報酬を作りたいときに使います。受け取った日は保存されます。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }
using { /Fortnite.com/Devices }

# 保存する値。最後に受け取った日（通し番号）
daily_bonus_data := class<final><persistable>:
    LastClaimDay:int = -1

var DailyBonusData:weak_map(player, daily_bonus_data) = map{}

# JST は UTC より 9 時間進んでいる
JstOffsetSeconds:float = 32400.0
SecondsPerDay:float = 86400.0

# JST の 0 時で 1 増える日の番号
TodayInJst()<decides><reads>:int =
    Floor[(GetSecondsSinceEpoch() + JstOffsetSeconds) / SecondsPerDay]

# 今日まだなら記録して成功。受け取り済みや退出済みなら失敗
TryClaimToday(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Today := TodayInJst[]
    if (Data := DailyBonusData[Player]):
        Data.LastClaimDay < Today
    set DailyBonusData[Player] = daily_bonus_data{LastClaimDay := Today}

daily_bonus_device := class(creative_device):

    @editable
    ClaimButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    AlreadyMessage:hud_message_device = hud_message_device{}

    OnBegin<override>()<suspends>:void =
        Subscription := ClaimButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (TryClaimToday[Player]):
                Granter.GrantItem(Agent)
            else:
                AlreadyMessage.Show(Agent)
```

## 全体の流れ
1. ボタンを押した`agent`を`player`にします。
2. `TryClaimToday`が、今日の日の番号と保存してある番号を比べます。
3. まだなら今日の番号を保存し、成功した場合だけアイテムを渡します。
4. 受け取り済みなら、その旨のメッセージを出します。

「受け取れるかの確認と記録」はセーブの関数に、「渡す・知らせる」はdeviceに置いています。報酬の中身や仕掛けを変えても、日付と保存の決まりには触らずに済みます。

## 解説
### 日付を「1日で1増える整数」にする
```verse
# 断片
    Floor[(GetSecondsSinceEpoch() + JstOffsetSeconds) / SecondsPerDay]
```
年月日に直さなくても、前回より番号が大きいかで「日が替わったか」が分かります。月末やうるう年の扱いも要りません。`Floor`は失敗する可能性がある式なので、`TodayInJst`は`<decides>`です。現在時刻を読むので`<computes>`にはできず、`<reads>`にしています（[GetSecondsSinceEpoch](../../verse-api/Verse/Verse/GetSecondsSinceEpoch.md)）。

9時間を足すのは、番号が切り替わる瞬間を日本の0時にするためです。足さないと朝9時に切り替わります。

### 保存するのは、最後に受け取った日だけ
```verse
# 断片
daily_bonus_data := class<final><persistable>:
    LastClaimDay:int = -1
```
「今日受け取った」という`logic`を保存すると、誰かが翌日に`false`へ戻す必要があります。日の番号なら、比べるだけで毎日自然に受け取れる状態になります。既定値の`-1`は「まだ一度も受け取っていない」の意味です。後で項目を足して、受け取る前に記録だけ作るようになっても、どの日の番号より小さいので、その日の分を受け取れます。保存の型の条件は[persistable](../../verse-language/persistable.md)にあります。

### 記録が無い場合と、古くない場合を分ける
```verse
# 断片
    if (Data := DailyBonusData[Player]):
        Data.LastClaimDay < Today
```
`<decides>`の関数では、`if`の本体に置いた比較が失敗すると関数ごと失敗します。記録が無ければ比較をせずに先へ進み、記録があって今日以降なら失敗、という3通りがこの2行です。

2つを1つの条件にまとめて`if (Data := …, Data.LastClaimDay < Today):`とすると、「記録が無い」と「受け取り済み」がどちらも条件の外れになり、区別できなくなります。ここはネストに意味があります。

### 確認と記録を、同じ関数の中で終える
```verse
# 断片
TryClaimToday(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Today := TodayInJst[]
```
成功は「今日ぶんを今記録した」という意味です。確認だけの関数と記録の関数に分けると、記録を呼び忘れたら何度でも受け取れます。途中で失敗すれば書き込みは残りません。抜けた人をキーに保存のmapへ触らないよう、`Player.IsActive[]`を最初に置いています（[セーブの読み書き](../01_VerseLanguage/SaveDataPatterns.md)）。

### 2つのifは、elseの意味を保つために分ける
```verse
# 断片
        if (Player := player[Agent]):
            if (TryClaimToday[Player]):
                Granter.GrantItem(Agent)
            else:
                AlreadyMessage.Show(Agent)
```
`agent`にはプレイヤー以外も含まれ、保存のキーにできるのは`player`だけです。外側が外れたら何もしない、内側が外れたら「受け取り済み」を出す、と扱いが違います。まとめて`else`を付けると、プレイヤーでない場合にもメッセージの側へ進みます。

### 渡すのは記録の後
`GrantItem`は巻き戻せないので、条件の中の`TryClaimToday`には含められません。そこで先に記録を確定させています。二重に渡ることは防げる代わりに、渡せなかった日の取り直しはできない順番です。granterに登録が無いと、その日の分は何も渡らずに終わります。

### 購読はdeferで解除する
`OnBegin`は`Sleep(Inf)`で止めておき、終わるときに`defer`で購読を解除します。Verse VMを使わないセッションでは、止められたときに一番外側の`defer`が走らない場合があります（UEFNでは未確認）。確実に外す形は[ItemShop](ItemShop.md)で説明しています。

## 置き方
1. `daily_bonus_device`をレベルに1つ置きます。
2. `ClaimButton`にbutton_deviceを入れます。
3. `Granter`に報酬を登録したitem_granter_deviceを入れます。
4. `AlreadyMessage`にhud_message_deviceを入れ、「今日は受け取り済みです」などを書きます。

## 「こうしたい」のとき
### 切り替わりを朝5時にしたい
足す秒数を、9時間から5時間引いた4時間分にします。

```verse
# 断片
JstOffsetSeconds:float = 14400.0
```

### 連続で受け取った日数を数えたい
`daily_bonus_data`に`Streak:int = 0`を足します。前回が`Today - 1`なら1増やし、それ以外は1に戻します。今の保存の行は`daily_bonus_data{LastClaimDay := Today}`で作り直すので、そのままでは`Streak`が既定値に戻ります。`Streak`も指定して作ってください。公開後でも、既定値のあるフィールドは後から足せます（[PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md)）。

## 気をつけること
- `GetSecondsSinceEpoch`は、同じフレーム・同じトランザクションの中では同じ値を返します。日の判定にはそれで十分です。
- 公開した後は、保存する型の形を自由に変えられません。項目は最初によく考えて決めましょう。
- セーブの`weak_map`は、数に上限があります。ほかのセーブがある場合は1つにまとめます（[SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。型チェッカーは永続変数の上限の設定が無いため、その1件だけは除いて判定しています。
- 未検証: UEFN での動き。

## 関連
- [GetSecondsSinceEpochのAPI](../../verse-api/Verse/Verse/GetSecondsSinceEpoch.md)
- [セーブデータの読み書き](../01_VerseLanguage/SaveDataPatterns.md)
- [実時刻のスケジュール](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)
