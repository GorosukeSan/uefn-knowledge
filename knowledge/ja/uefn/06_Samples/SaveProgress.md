# どこまで進んだかを次に遊ぶときまで残す

> 要約: 「前回はステージ3まで行った」を、島を抜けても覚えておきたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 保存する形。公開した後はフィールドを消したり型を変えたりしない
progress_data := class<final><persistable>:
    BestStage:int = 0

var ProgressMap:weak_map(player, progress_data) = map{}

# 読み書きはこの 2 つだけを通す。抜けた人は失敗する
LoadBestStage(Player:player)<decides><transacts>:int =
    Player.IsActive[]
    if (Data := ProgressMap[Player]):
        Data.BestStage
    else:
        0

SaveBestStage(Player:player, Stage:int)<decides><transacts>:void =
    Player.IsActive[]
    Stage > LoadBestStage[Player]
    set ProgressMap[Player] = progress_data{BestStage := Stage}

# 何番目のトリガーかを本体へ伝える係
stage_listener := class:
    Owner:progress_device
    Stage:int

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Owner.Reach(Agent, Stage)

progress_device := class(creative_device):

    # ステージの順に並べる（1 つ目がステージ 1）
    @editable
    StageTriggers:[]trigger_device = array{}

    @editable
    ShowButton:button_device = button_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    var Subscriptions:[]cancelable = array{}

    BestText<localizes>(Stage:int):message = "最高到達: ステージ {Stage}"

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShowButton.InteractedWithEvent.Subscribe(OnShow)}
        for (Index -> Trigger : StageTriggers):
            Listener := stage_listener{Owner := Self, Stage := Index + 1}
            set Subscriptions += array{Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Reach(Agent:agent, Stage:int):void =
        if (Player := player[Agent], SaveBestStage[Player, Stage]):
            MessageDevice.Show(Agent, BestText(Stage))

    OnShow(Agent:agent):void =
        if (Player := player[Agent], Stage := LoadBestStage[Player]):
            MessageDevice.Show(Agent, BestText(Stage))
```

## 全体の流れ
1. 開始時に、ボタンと各ステージのトリガーを購読します。トリガーは`stage_listener`がステージ番号を持ちます。
2. トリガーを踏むと`Reach`が`SaveBestStage`を呼び、記録が伸びたときだけ本人に表示します。
3. ボタンを押すと`OnShow`が`LoadBestStage`で読み、本人に表示します。
4. 保存先は`ProgressMap`1つで、触るのは読み書きの2つの関数だけです。

入口を2つに絞るのは、「抜けた人を鍵にしない」「記録を下げない」という決まりを、呼ぶ側に任せないためです。

## 解説
### 保存したい値はモジュール直下のweak_mapに置く
```verse
# 断片
var ProgressMap:weak_map(player, progress_data) = map{}
```
ふつうの変数やcomponentのmapは、セッションが終われば消えます。`weak_map(player, ...)`は保存データとして扱われ、値の型は`<persistable>`でなければいけません。数や一覧の取得はできないので、「自分の記録を読む」使い方に向いています（[weak_map](../../verse-language/weak_map.md)）。

保存の型を`int`ではなくclassにしてあるのは、後から項目を足せるようにするためです（[PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md)）。

### 読み書きの先頭でIsActiveを確かめる
```verse
# 断片
    Player.IsActive[]
    if (Data := ProgressMap[Player]):
        Data.BestStage
    else:
        0
```
抜けた人を鍵にして永続のmapに触ると実行時エラーになります。`<decides>`の関数の先頭に置くと、抜けた人では関数全体が失敗し、呼ぶ側は`if`で受けるしかありません。

記録がないのは失敗ではなく0として返します。失敗は「読んではいけない」だけに使う、という分け方です。そのため、初めての人がボタンを押すと「ステージ 0」と出ます（[SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)）。

### 「伸びたときだけ」を条件の行にする
```verse
# 断片
    Player.IsActive[]
    Stage > LoadBestStage[Player]
    set ProgressMap[Player] = progress_data{BestStage := Stage}
```
`<decides>`の関数では、行がそのまま条件になります。比較が外れるとそこで関数が失敗し、下の`set`は実行されません。`if`で包まなくても、記録が下がらないことが保証できます。`<transacts>`も付いているので、呼び出し元の条件がこの後で失敗すれば、書き込みも巻き戻ります（[decides](../../verse-language/decides.md)）。

### 保存できたことを、表示の条件にする
```verse
# 断片
        if (Player := player[Agent], SaveBestStage[Player, Stage]):
            MessageDevice.Show(Agent, BestText(Stage))
```
プレイヤーでない、抜けた、記録が伸びていない。どれでも何も出さないので、1つの条件に並べています。`SaveBestStage`が`logic`ではなく失敗で答えるから、こう書けます。外れた理由ごとに文を変えたくなった場合は、比較を呼ぶ側に出して`if`を分けます。

### ステージ番号はlistenerに持たせる
`TriggeredEvent`が渡すのは`?agent`だけで、どのトリガーかは分かりません。そこで1つごとに`stage_listener`を作り、そのメソッドを購読します。番号は`Index + 1`なので、配列に並べた順がそのままステージ順です。

`?agent`なのは、人がいなくてもトリガーは動くことがあるためで、`MaybeAgent?`で人がいるときだけ先へ進みます。購読は`cancelable`を集めて`OnEnd`で解除します。

## 置き方
1. このdeviceを置き、ステージの区切りごとにトリガーを置きます。
2. StageTriggersに、ステージの順でトリガーを入れます。
3. 記録を見るボタンをShowButtonに、HUDメッセージの仕掛けをMessageDeviceに入れます。

## 「こうしたい」のとき
### 保存する項目を増やしたい
```verse
# 断片: 項目を足す。新しいフィールドには既定値を付け、書くときは全部の値を写す
progress_data := class<final><persistable>:
    BestStage:int = 0
    ClearCount:int = 0

AddClear(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Old := ProgressMap[Player] or progress_data{}
    set ProgressMap[Player] = progress_data{BestStage := Old.BestStage, ClearCount := Old.ClearCount + 1}
```
既定値があれば、今までのセーブもそのまま読めます。書くときに写し忘れたフィールドは、既定値に戻ってしまいます。SaveBestStageの側も同じように直してください。

### 続きから始めたい
復帰地点をステージの順に並べた配列を用意して、`LoadBestStage[Player] - 1`番目へ移動させます。配列は0番から始まるので、1を引きます。記録がない人は-1番になり、配列を引く所で失敗するので、最初の地点のままにしておけます。移動の書き方は[テレポートとステイシス](../04_Gameplay_Platform/TeleportAndStasis.md)を参照してください。

## 気をつけること
公開した後は、保存の型のフィールドを消したり、名前や型を変えたりできません。名前は公開前に決めてください（[PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md)）。

永続のweak_mapには、プロジェクト全体で個数の上限があります。項目ごとにmapを増やさず、1つのクラスにまとめましょう（[WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動きと、セッションをまたいで残ること、断片のコード。

## 関連
- [セーブデータの読み書き](../01_VerseLanguage/SaveDataPatterns.md)
- [セーブデータの運用設計](../04_Gameplay_Platform/SaveDataOperations.md)
