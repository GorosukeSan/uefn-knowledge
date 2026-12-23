# 消えて戻る床

> 要約: 一定の間隔で消えたり戻ったりする足場を作りたいときのサンプルです。消える前に点滅して知らせます。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# 消えて戻る床。床の entity に付ける
timed_platform_component<public> := class<final_super>(component):
    # 最初に待つ秒数。床ごとにずらす
    @editable
    StartDelay<public>:float = 0.0

    # 乗れる秒数
    @editable
    SolidSeconds<public>:float = 3.0

    # 消える前に点滅する秒数
    @editable
    WarningSeconds<public>:float = 1.0

    # 消えている秒数
    @editable
    GoneSeconds<public>:float = 2.0

    BlinkSeconds:float = 0.2
    MinSeconds:float = 0.1

    OnSimulate<override>()<suspends>:void =
        defer:
            SetSolid(true)
        Sleep(StartDelay)
        loop:
            SetSolid(true)
            Sleep(Max(SolidSeconds, MinSeconds))
            Blink()
            SetSolid(false)
            Sleep(Max(GoneSeconds, MinSeconds))

    # 見た目だけを点滅させる。当たりは残る
    Blink()<suspends>:void =
        var Elapsed:float = 0.0
        var Shown:logic = true
        loop:
            if (Elapsed >= WarningSeconds):
                break
            set Shown = if (Shown?) then false else true
            for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
                set Mesh.Visible = Shown
            Sleep(BlinkSeconds)
            set Elapsed += BlinkSeconds

    SetSolid(Solid:logic):void =
        for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid
```

## 全体の流れ
1. 最初に`StartDelay`だけ待ちます。
2. 「乗れる → 点滅 → 消える」を`loop`で繰り返します。
3. 途中で止められたら、`defer`が床を乗れる状態に戻します。

周期の進み方は`OnSimulate`に、床の切り替え方は`SetSolid`と`Blink`に分けています。`OnSimulate`を上から読めば1周が分かり、「踏んだら崩れる」のような別の周期にも、切り替えの関数をそのまま使えます。

## 解説
### 周期はイベントではなく、上から下へ書く
```verse
# 断片
        loop:
            SetSolid(true)
            Sleep(Max(SolidSeconds, MinSeconds))
            Blink()
            SetSolid(false)
            Sleep(Max(GoneSeconds, MinSeconds))
```
タイマーのイベントと状態の変数を組み合わせなくても、`Sleep`を挟んで順に書けば、今どの段階かは実行中の行が表します。`Blink`も`<suspends>`の関数なので、そのまま呼ぶと点滅が終わるまで次へ進みません。`spawn`で呼ぶと、点滅の途中で床が消えてしまいます。

### 後片付けは、最初の待ちより前に予約する
```verse
# 断片
        defer:
            SetSolid(true)
        Sleep(StartDelay)
```
`loop`は自分では終わらないので、後ろに「戻す処理」を書いても実行されません。`defer`はブロックを抜けるときに動きます。その行まで来て初めて予約されるので、どの`Sleep`よりも前に書きます（[defer](../../verse-language/defer.md)）。

### ずらしは、loopの外で1回だけ
`Sleep(StartDelay)`はloopの前にあるので、最初の周期だけが遅れ、その後は同じ間隔で進みます。床ごとに違う値を入れると、ずれたまま順番に消えていきます。

### 秒数に下限をつける
```verse
# 断片
    BlinkSeconds:float = 0.2
    MinSeconds:float = 0.1
```
`Sleep`に負の値を渡すと、譲らずにすぐ戻ります。編集画面で負の秒数が入ると、`loop`が一度も待たずに回り続けることになりかねません。`Max(SolidSeconds, MinSeconds)`で、必ず時間を進めるようにしています（[Sleepの値](../01_VerseLanguage/FrameTimingAndSleep.md)）。

### 点滅は見た目だけ、消すときは当たりも
```verse
# 断片
            set Shown = if (Shown?) then false else true
            for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
                set Mesh.Visible = Shown
```
点滅は予告なので、乗れる状態は変えません。当たりまで切ると、点滅の間に足がすり抜けます。`for`の条件でメッシュだけに絞り、ほかのcomponentには何もしないで次へ進みます。

`SetSolid`は3つの値をまとめて書きます。呼ぶ側は`true`か`false`を渡すだけなので、戻し忘れる値が出ません。

### 終わりの条件は、loopの先頭で調べる
```verse
# 断片
        loop:
            if (Elapsed >= WarningSeconds):
                break
```
回数が先に決まらないので、`for`ではなく`loop`と`break`を使っています。調べるのを先頭に置くと、`WarningSeconds`が0の場合は一度も点滅せずに抜けます。末尾に置くと、0でも1回は切り替わって待ってしまいます。予告の要らない床は、秒数を0にするだけで作れます（[loop](../../verse-language/loop.md)）。

### 点滅の長さは、待った回数で数える
```verse
# 断片
            Sleep(BlinkSeconds)
            set Elapsed += BlinkSeconds
```
`Elapsed`は実際にたった時間ではなく、頼んだ秒数の合計です。`Sleep`は指定した時間の後の更新で戻るので、点滅は`WarningSeconds`より少し長くなることがあります。演出の回数をそろえるにはこれで足ります。複数の床や音楽と正確に合わせたい場合は、`GetSimulationElapsedTime`で実際の時間を測る形にします。

## 置き方
1. 床のentity（メッシュ付き）に`timed_platform_component`を付けます。
2. `SolidSeconds`、`WarningSeconds`、`GoneSeconds`を入れます。
3. 床を並べる場合は、`StartDelay`を少しずつずらすと、順番に消えていきます。

## 「こうしたい」のとき
### 踏んだら崩れるようにしたい

```verse
# 断片
# 子の検知用メッシュに人が入るまで待つ
WaitForStep()<suspends>:void =
    for (Child : Entity.GetEntities(), Trigger := Child.GetComponent[mesh_component]):
        loop:
            Other := Trigger.EntityEnteredEvent.Await()
            # 床など、人以外の重なりは無視する
            if (Other.GetComponent[possessable_component].Agent?):
                return
    # 検知用メッシュが無ければ崩さない
    Print("timed_platform: 検知用メッシュがありません")
    Sleep(Inf)

Crumble()<suspends>:void =
    loop:
        SetSolid(true)
        WaitForStep()
        Blink()
        SetSolid(false)
        Sleep(Max(GoneSeconds, MinSeconds))
```

子に重なり用の検知メッシュを置きます。`OnSimulate`の`defer`は残し、`Sleep(StartDelay)`と`loop`を`Crumble()`の呼び出しに置き換えます。`defer`まで消すと、消えている間に止められた床が戻りません。検知メッシュは床より少し上に出して置くのがポイントです。

### 順番に消したい

コードはそのままで、床ごとに`StartDelay`を0、0.5、1.0のように入れます。全部の秒数の合計をそろえないと、ずれていきます。

## 気をつけること
消すときは`Visible`、`Collidable`、`Queryable`の3つを切っています。v44.10では、`Collidable = false`だけだと人はまだ乗れて、見えない床の上に立ててしまいます。

床のメッシュは、componentと同じentityに付けてください。子のentityのメッシュは消えません。

`Sleep`で時間を数えているので、長く動かすと床どうしの間隔が少しずつずれる可能性があります（確かめていません）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコードと、「こうしたい」の断片（サンプルに組み込んで確認）。
- 未検証: UEFNでの点滅と当たりの切り替わり、乗っている人が落ちるかどうか。

## 関連
- [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [DeferCleanup](../01_VerseLanguage/DeferCleanup.md)
- [FallReset](FallReset.md)
- [MovingPlatform](MovingPlatform.md)
