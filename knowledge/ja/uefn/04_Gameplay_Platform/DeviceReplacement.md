# 仕掛けをScene GraphとVerseで置き換える

> 要約: ボタン・バリア・消える床・タイマーなどを、仕掛けを置かずにentityとcomponentで作りたい、というときに何が置き換えられるかをまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（表の行の多くは1回ずつの確認。サンプルのコードそのものは型チェックまで）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 操作の案内に出す文
DropPrompt<localizes>:message = "床を落とす"

# 操作すると消えて、しばらくすると戻る床
vanishing_floor_component<public> := class<final_super>(component):

    # 操作してから消えるまでの秒数
    @editable
    WarningSeconds:float = 1.0

    # 消えている秒数
    @editable
    HiddenSeconds:float = 3.0

    var Presses:?cancelable = false
    Pressed:event() = event(){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Button := Entity.GetComponent[basic_interactable_component]):
            set Button.CanInteractMessage = DropPrompt
            set Presses = option{Button.SucceededEvent.Subscribe(OnPressed)}

    OnSimulate<override>()<suspends>:void =
        loop:
            Pressed.Await()
            Sleep(WarningSeconds)
            SetPresent(false)
            Sleep(HiddenSeconds)
            SetPresent(true)

    OnEndSimulation<override>():void =
        if (Subscription := Presses?):
            Subscription.Cancel()
        set Presses = false
        # 消えている間に終わっても、床を残さず元に戻す
        SetPresent(true)
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        Pressed.Signal()

    SetPresent(Present:logic):void =
        for (Part : Entity.GetComponents(), Mesh := mesh_component[Part]):
            set Mesh.Visible = Present
            # 人が乗れるかは Queryable で決まる
            set Mesh.Queryable = Present
```

床を操作すると、1秒後に床が消えて、3秒後に戻るcomponentです。ボタン、タイマー、消える床の3つの仕掛けを、1つのentityにまとめています。

ここで大事なのは`Queryable`です。人が乗れるかどうかを決めているのは`Collidable`ではなく`Queryable`なので、`Collidable = false`だけでは落ちません。見た目は`Visible`で別に消します。

## 置き方
1. 床にするentityを作り、mesh（cubeなど）を付けます。
2. 同じentityに`basic_interactable_component`を付けます。
3. vanishing_floor_componentを付けて、WarningSecondsとHiddenSecondsを決めます。

## 置き換えの表
上空に置いたcubeと1人のプレイヤーで測った結果です。

| 仕掛け | 置き換え | 作り方と結果 |
|---|---|---|
| 動く床・昇降する床 | できる | cubeと`keyframed_movement_component`。前と上へ600cm動かしても、人は乗ったままでした |
| 〃（Verseのloop） | できる | 毎フレーム`SetGlobalTransform`。人も同じだけ進みました |
| 一瞬で遠くへ移る床 | できる | `SetGlobalTransform`を1回。20m動かすと乗っている人も20m動きました |
| バリア・見えない床 | できる | `Visible = false`でも乗れて、壁として人を押します |
| 落とし穴・消える床 | できる | `Disable()`か`Queryable = false`。1秒で13m落ちました |
| 人を押す壁 | できる | cubeを400cm動かすと、人が207cm押されました |
| ボリュームの入退場 | できる | `EntityEnteredEvent`と`EntityExitedEvent`。ただしcubeは人を押し出します |
| 今だれがいるか | できる | `FindOverlapHits` |
| ボタン | できる | `basic_interactable_component`。`Disable()`すると`CanInteract`が失敗します |
| タイマー | できる | `Sleep(1.0)`を5回で5.009秒でした |
| 体力・シールドの増減 | できる | `SetMaxHealth`・`SetHealth`・`SetShield`・`Damage` |
| チームの変更 | できる | `AddToTeam` |
| 見ている物を調べる | できる | 目線から`FindSweepHits` |
| NPCスポナー | できる（公開できない） | `guard_template{}`を置いて`NavigateTo`。ひな形が`@experimental`です（[StandardEntities](../02_SceneGraphDesign/StandardEntities.md)） |
| アイテムを渡す | できる | 標準のアイテムを作って`AddItem` |
| 跳ね台 | 一部だけ | 床を0.3秒で400cm押し上げると、450cmまで上がりました |
| 速度を与える打ち上げ | できない | 物理を無効にした島では、`SetLinearVelocity`と`ApplyLinearImpulse`が効きません |
| 椅子 | できない | `occupancy_component`の`Occupy`は成功しますが、人の位置は変わりません |

## 「こうしたい」のとき

### 床を消さずに遠くへ移したい
```verse
# 断片
Current := Entity.GetGlobalTransform()
NewTransform := transform:
    Translation := Current.Translation + vector3{Forward := 2000.0}
    Rotation := Current.Rotation
    Scale := Current.Scale
Entity.SetGlobalTransform(NewTransform)
```
乗っている人も一緒に運ばれます。椅子や親子付けは要りません。

### 体力を回復させたい
```verse
# 断片
if (Character := Player.GetFortCharacter[]):
    Character.SetMaxHealth(200.0)
    Character.SetHealth(150.0)
    Character.SetShield(50.0)
```
`SetHealth`に1未満を渡しても1になり、撃破はされません。撃破したい場合は`Damage`を使います。

## 気をつけること
- 標準のcubeをボリュームに使うと、`Collidable = false`でも人は中にいられず、入った直後に押し出されます。当たりのプロファイルが重なり（Overlap）のメッシュか、`FindOverlapHits`を使ってください（[範囲検知](../02_SceneGraphDesign/VolumeZoneDesign.md)）。
- 当たりの決まり方は[MeshCollision](../02_SceneGraphDesign/MeshCollision.md)にまとめています。
- 椅子の代わりは、位置を毎フレーム合わせるか`PutInStasis`で止める形になります。座る見た目は付きません。
- 座る見た目、マッチメイキング、島の設定、弾や武器の細かい調整は、仕掛けを使ったほうが良いです。Verse側に同じ働きのAPIが見つかりませんでした（v44.10時点）。
- 打ち上げは`movement_modulator_device`の`Impulse`か、島の物理を有効にする方法もあります。どちらもUEFNではまだ確認していません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 確認済み（v44.10実機、2とおり）: 床の当たりは`Queryable`で決まること、動く床、速度を与える打ち上げが効かないこと、椅子が付いてこないこと。
- 片側だけ確認: 表のほかの行（1回ずつ）。
- 未検証: サンプルを置いたときの動き、ボタンの表示と長押し、2人以上、動く床の見た目の滑らかさ。

## 関連
- [範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [MeshCollision](../02_SceneGraphDesign/MeshCollision.md)
- [StandardEntities](../02_SceneGraphDesign/StandardEntities.md)
