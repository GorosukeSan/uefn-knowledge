# 点滅する明かりを、危険の合図に切り替える

> 要約: いつもはゆっくり点滅する明かりを、警報のときだけ速い点滅に変えたいときに使います。止めると元の明るさに戻ります。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# 明かりの状態。同時に成り立たないので 1 つの enum にする
light_mode<public> := enum:
    # つけたまま
    Steady
    # ゆっくり点滅
    Blinking
    # 危険を知らせる速い点滅
    Warning

# sphere_light_component と同じ entity に付ける
blinking_light_component<public> := class<final_super>(component):
    # 始めの状態。切り替えは SetMode で行う
    @editable
    var<private> Mode<public>:light_mode = light_mode.Blinking

    # ゆっくり点滅するとき、明るい時間と暗い時間（秒）
    @editable
    BlinkSeconds:float = 1.0

    # 速く点滅するとき、明るい時間と暗い時間（秒）
    @editable
    WarningSeconds:float = 0.2

    # 暗いときの明るさ。元の明るさに掛ける
    @editable
    DimRate:float = 0.1

    ModeChanged<private>:event() = event(){}

    # 外から呼んで切り替える
    SetMode<public>(NewMode:light_mode):void =
        if (NewMode <> Mode):
            set Mode = NewMode
            ModeChanged.Signal()

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            loop:
                # 状態が変わったら、今の点滅を取り消して選び直す
                race:
                    RunMode(Light)
                    ModeChanged.Await()
        else:
            Print("blinking_light: sphere_light_component がありません")

    RunMode(Light:sphere_light_component)<suspends>:void =
        case (Mode):
            light_mode.Steady => Sleep(Inf)
            light_mode.Blinking => Blink(Light, BlinkSeconds)
            light_mode.Warning => Blink(Light, WarningSeconds)

    # 取り消されるまで点滅する。どこで止まっても元の明るさに戻す
    Blink(Light:sphere_light_component, Seconds:float)<suspends>:void =
        Normal := Light.Intensity
        HalfCycle := Max(Seconds, 0.17)
        defer:
            set Light.Intensity = Normal
        loop:
            set Light.Intensity = Normal * DimRate
            Sleep(HalfCycle)
            set Light.Intensity = Normal
            Sleep(HalfCycle)

# 呼ぶ側の例。明かりの親 entity に、操作できる component と一緒に付ける
alarm_switch_component<public> := class<final_super>(component):
    # 警告を続ける秒数
    @editable
    AlarmSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Interactable.SucceededEvent.Await()
                SetLights(light_mode.Warning)
                defer:
                    SetLights(light_mode.Blinking)
                Sleep(AlarmSeconds)

    # この entity と、その下にある明かりを全部切り替える
    SetLights(NewMode:light_mode):void =
        for (Light : Entity.FindDescendantComponents(blinking_light_component)):
            Light.SetMode(NewMode)
```

## 全体の流れ
1. `blinking_light_component`が、今の`Mode`に合った点滅を始めます。
2. 外から`SetMode`が呼ばれると、`Mode`を書き換えて`ModeChanged`で知らせます。
3. 動いていた点滅が取り消され、明るさが元に戻ります。
4. 1に戻り、新しい`Mode`の点滅を始めます。

`alarm_switch_component`は呼ぶ側の例です。操作されたら、下にある明かりを全部`Warning`にして、`AlarmSeconds`が過ぎたら`Blinking`に戻します。明かりは「どう光るか」だけ、スイッチは「いつ切り替えるか」だけを受け持つので、呼ぶ側はトリガーやボスの登場に差し替えられます。

## 解説
### 光り方は1つのenumで持つ
```verse
light_mode<public> := enum:
    # つけたまま
    Steady
    # ゆっくり点滅
    Blinking
    # 危険を知らせる速い点滅
    Warning
```
「点滅中か」「警告中か」を別々の`logic`にすると、両方がtrueのときにどう光るかを決めなければなりません。enumなら状態はいつも1つです。`RunMode`の`case`は全部の値を書いて`_`を置いていないので、状態を足して書き忘れるとコンパイルで気づけます。

### 切り替えは、値を書いてから知らせる
```verse
        if (NewMode <> Mode):
            set Mode = NewMode
            ModeChanged.Signal()
```
`Signal`は、待っている人がいないと消えます（[eventの意味](../01_VerseLanguage/EventAndTaskSemantics.md)）。先に`Mode`へ書いておけば、`OnSimulate`が始まる前に呼ばれても、始まったときに新しい`Mode`を読みます。

同じ状態なら何もしません。警告中にもう一度`Warning`を指定されても、点滅が最初からやり直しになることはありません。

`Mode`は`var<private>`なので、外からは読めても書けません。書き換えが`SetMode`だけになり、知らせ忘れが起きません。

### 点滅と切り替えの通知は、raceで同時に待つ
```verse
            loop:
                # 状態が変わったら、今の点滅を取り消して選び直す
                race:
                    RunMode(Light)
                    ModeChanged.Await()
```
点滅は自分では終わらないので、先に終わるのはいつも通知の側です。通知が来ると、続いていた点滅は取り消されます。`Steady`の`Sleep(Inf)`も同じ役目で、何もせずに取り消されるのを待ちます。

点滅の側で毎回「状態が変わったか」を調べる書き方だと、`Sleep`が終わるまで切り替わりません。`race`なら、待っている途中でも切り替わります。

### 元の明るさには、deferで戻す
```verse
        Normal := Light.Intensity
        HalfCycle := Max(Seconds, 0.17)
        defer:
            set Light.Intensity = Normal
```
明るさを変える前に今の値を覚え、`defer`で戻します。暗い瞬間に取り消されても、componentが外されても、暗いままにはなりません。戻し終わってから次の`Blink`が始まるので、次に読む`Light.Intensity`も元の明るさです。

`defer`と`race`は、わざと別の関数に置いています。同じ関数に書くと、Verse VMを使わないセッションでは、外から止められたときに`defer`が実行されません（[deferによる後片付けの一元化](../01_VerseLanguage/DeferCleanup.md)）。

### 点滅は1秒に3回まで
公式のGame Examplesのページに、どの要素も1秒に3回を超えて点滅させない、という規則があります（[テンプレート島・Feature Examplesの使い分けと、点滅の規則](../04_Gameplay_Platform/FeatureExamplesAndTemplates.md)の4）。明るい時間と暗い時間をどちらも0.17秒以上にすると、1秒に3回を超えません。`@editable`にどんな値が入っても守られるように、`Max`で下限を付けました。

この下限には、もう1つ役目があります。`Sleep`に負の値を渡すと待たずに終わるので、`loop`が止まらなくなります。

## 置き方
1. 空のentityを作り、`alarm_switch_component`と`basic_interactable_component`、操作する物の`mesh_component`を付けます。
2. その子に明かりのentityを置き、`sphere_light_component`と`blinking_light_component`を付けます。いくつ置いてもかまいません。
3. `sphere_light_component`の`Intensity`に、明るいときの明るさを入れます。
4. `Mode`に始めの状態を入れ、`BlinkSeconds`、`WarningSeconds`、`DimRate`を決めます。

スイッチが要らない場合は、2の明かりだけでも点滅します。

## 「こうしたい」のとき
### 警告のときだけ赤くしたい
`using { /Verse.org/Colors }`を足し、`RunMode`の`Warning`の行を`BlinkRed(Light)`に替えます。

```verse
    BlinkRed(Light:sphere_light_component)<suspends>:void =
        NormalColor := Light.ColorFilter
        defer:
            set Light.ColorFilter = NormalColor
        set Light.ColorFilter = NamedColors.Red
        Blink(Light, WarningSeconds)
```
色は`BlinkRed`の`defer`、明るさは`Blink`の`defer`が戻します。変えた関数が自分で戻す形なので、組み合わせても戻し忘れません。

### スポットライトなど、別の種類の明かりで使いたい
`Intensity`は`light_component`には無く、`sphere_light_component`などの派生が持っています。スポットライトだけなら、型を`spot_light_component`に替えます。種類を問わないなら、型を`light_component`にして、明るさの代わりにオンとオフを切り替えます。

```verse
    Blink(Light:light_component, Seconds:float)<suspends>:void =
        HalfCycle := Max(Seconds, 0.17)
        defer:
            Light.Enable()
        loop:
            Light.Disable()
            Sleep(HalfCycle)
            Light.Enable()
            Sleep(HalfCycle)
```
この形では`DimRate`は使いません。暗いときは完全に消えます。

### 普段はつけたままにしたい
明かりの`Mode`を`Steady`にして、`alarm_switch_component`が戻す値も`light_mode.Steady`にします。

## 気をつけること
- 警告の間に押されたスイッチは無視されます。`Sleep`の間は、`SucceededEvent`を待っていないためです。
- `Blink`が動いている間に、ほかのcomponentから`Intensity`を書かないでください。次に明暗が替わるときに上書きされます。明るさを変えたい場合は、`Steady`の間に書きます。
- 明かりは全員に共通で、人ごとには変えられません（[ライティング・露出・画質別の出し分け](../03_UI_Presentation/LightingAndNonLumen.md)）。人ごとの記録も無いので、途中参加や退出、復帰のための処理は要りません。
- シミュレーションが終わると`OnSimulate`ごと取り消され、`defer`が明るさを戻します。

## 関連
- [deferによる後片付け](../01_VerseLanguage/DeferCleanup.md)
- [light_component](../../verse-api/Verse/light_component/README.md)
- [揺らぐ懐中電灯](../03_UI_Presentation/DarknessAndFlashlight.md)
- [待機・プレイ中・結果をきれいに切り替える](StateMachine.md)
