# 敵をウェーブごとに出し、倒し切ったら次へ進む

> 要約: 防衛戦のように「全部倒したら次の波」を作りたいときに使います。NPCスポナーで決めた数を出し、生き残りを数えて次へ進みます。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

wave_spawner_device := class(creative_device):

    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    # 全ウェーブを倒し切ったら鳴らすトリガー
    @editable
    ClearTrigger:trigger_device = trigger_device{}

    # ウェーブごとの出現数
    @editable
    WaveSizes:[]int = array{3, 5, 8}

    @editable
    SpawnIntervalSeconds:float = 0.5

    @editable
    RestSeconds:float = 5.0

    # 出した直後に「全滅」と判定しないための待ち
    SettleSeconds:float = 1.0
    CheckIntervalSeconds:float = 0.5

    var AliveCount:int = 0
    var Subscriptions:[]cancelable = array{}

    WaveText<localizes>(Wave:int):message = "ウェーブ {Wave}"

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set AliveCount = 0
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
        for (WaveIndex -> Size : WaveSizes):
            RunWave(WaveIndex + 1, Size)
        ClearTrigger.Trigger()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    RunWave(Wave:int, Size:int)<suspends>:void =
        Sleep(RestSeconds)
        MessageDevice.Show(WaveText(Wave), ?DisplayTime := 3.0)
        for (Index := 1..Size):
            Spawner.Spawn()
            Sleep(SpawnIntervalSeconds)
        Sleep(SettleSeconds)
        loop:
            if (AliveCount <= 0):
                break
            Sleep(CheckIntervalSeconds)

    OnSpawned(Agent:agent):void =
        set AliveCount += 1

    OnEliminated(Result:device_ai_interaction_result):void =
        set AliveCount -= 1
```

## 全体の流れ
1. 出現と撃破のイベントを購読して、スポナーを有効にします。
2. ウェーブごとに、休憩してから決めた数を1体ずつ出します。
3. 生存数が0になるまで見張り、全部終わったら`ClearTrigger`を鳴らします。

生存数を増減するのはイベント側、待つのは`RunWave`側と分けています。`RunWave`は`AliveCount`を見るだけなので、敵がどう倒されたかを知る必要がありません。

## 解説
### 出した回数ではなく、出た回数を数える
```verse
# 断片
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
```
`Spawn`は「出そうとする」だけの関数で、戻り値がありません。呼んだ回数を足すと、スポナーの上限などで出られなかった分まで数えてしまい、倒す相手がいないのに次へ進めなくなります。そのため、実際に出たときの`SpawnedEvent`で足します（[Spawn](../../verse-api/Fortnite/npc_spawner_device/Spawn.md)）。

購読は`Enable`より先に済ませます。後から購読すると、その間に出た分を数え落とすおそれがあります。解除は`OnEnd`で、まとめて行います。

### 1つのウェーブを、待てる関数にする
```verse
# 断片
        for (WaveIndex -> Size : WaveSizes):
            RunWave(WaveIndex + 1, Size)
```
`for`の本体からは`<suspends>`の関数を呼べます。`RunWave`が戻るまで次の要素に進まないので、「前の波が終わったら次」が、状態の管理なしで書けます。添字は0から始まるため、表示には1を足しています（[for](../../verse-language/for.md)）。

`RunWave`の中の`for (Index := 1..Size)`は両端を含むので、ちょうど`Size`回になります。休憩を波の先頭に置いているのは、1波目の前にも準備の時間を取るためです。

### 全滅は、イベントを待たずに状態で調べる
```verse
# 断片
        loop:
            if (AliveCount <= 0):
                break
            Sleep(CheckIntervalSeconds)
```
`EliminatedEvent.Await()`で待つ形にすると、待ち始める前に全部倒されていた場合、次の知らせは来ません。イベントはためておかれないためです（[eventとtask](../01_VerseLanguage/EventAndTaskSemantics.md)）。今の数を見て確かめれば、いつ倒されていても同じように進めます。

比較を`= 0`ではなく`<= 0`にしているのは、想定より多く撃破が届いて負になっても、止まらないようにするためです。

### 出した直後の0を、全滅と間違えない
```verse
# 断片
        Sleep(SettleSeconds)
```
`Spawn`を呼んだ直後は、まだ出現が済んでおらず、生存数が0のことがあります。そのまま見張りに入ると、1体も出ないうちに次の波へ進みます。`SpawnIntervalSeconds`で間を空けていても、最後の1体には猶予が要るので、少し待ってから調べ始めます。

時間は保証ではなく余裕です。出現が遅い環境では値を大きくしてください。

### 購読の関数は、数を変えるだけにする
`OnSpawned`と`OnEliminated`は引数を使っていません。`Subscribe`に渡す関数は、イベントの型に合わせて引数を受ける必要があるためです。

中で待ったり次の波を始めたりせず、数を1つ変えて終わりにします。進行は`OnBegin`から始まる1本の流れだけになり、同時に2つの波が走ることがありません。

## 置き方
1. NPCスポナーを置いて`Spawner`に入れます。スポナー側の自動出現はオフにして、総数の上限はウェーブの合計より大きくします。
2. HUDメッセージの仕掛けを`MessageDevice`に入れます。
3. クリア時に動かすトリガーを`ClearTrigger`に入れます。
4. このdeviceの`WaveSizes`に、ウェーブごとの数を並べます。

## 「こうしたい」のとき
### 倒し切れなくても時間で次へ進めたい
```verse
# 断片: RunWave を差し替える。時間切れでも次へ進む
    @editable
    WaveLimitSeconds:float = 90.0

    RunWave(Wave:int, Size:int)<suspends>:void =
        Sleep(RestSeconds)
        MessageDevice.Show(WaveText(Wave), ?DisplayTime := 3.0)
        for (Index := 1..Size):
            Spawner.Spawn()
            Sleep(SpawnIntervalSeconds)
        Sleep(SettleSeconds)
        race:
            loop:
                if (AliveCount <= 0):
                    break
                Sleep(CheckIntervalSeconds)
            Sleep(WaveLimitSeconds)
```
「全滅」と「時間切れ」を`race`で競わせています。残った敵はそのまま次のウェーブに混ざります。

### 終わりのないウェーブにしたい
```verse
# 断片: OnBegin の for と ClearTrigger を差し替える。1 体ずつ増やしながら続ける
    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set AliveCount = 0
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
        var Wave:int = 1
        loop:
            RunWave(Wave, 2 + Wave)
            set Wave += 1
```
ウェーブが進むほど1体ずつ増えていきます。同時に出る数の上限は、スポナーの設定も確認してください。

## 気をつけること
敵が落下などで取り残されると、生存数が減らずに止まって見えます。時間切れの変え方を入れておくと安心です。

スポナーの準備や、出た直後のNPCの扱いは[NPCスポナーとNPCの制御](../04_Gameplay_Platform/NpcSpawnerDevices.md)を参照してください。落下などで消えた場合に`EliminatedEvent`が来るかは、確認していません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [NPCスポナーとNPCの制御](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [先取点で勝ち](RoundScore.md)
