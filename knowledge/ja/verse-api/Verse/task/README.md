# task

> 要約: `spawn`で走らせた処理を表します。`Await()`で終わるのを待ち、結果を受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Concurrency`

## 使いどころ
先に始めておいて、結果はあとで受け取りたいときに使います。重い準備を裏で進めながら演出を見せ、両方がそろったら次へ進む、といった場面です。

2つの処理を同時に走らせて両方を待つだけなら`sync`、先に終わった方だけでよいなら`race`の方が短く書けます。`task`が要るのは、始める場所と待つ場所が離れているときです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

# 演出を見せている間に、次の面の準備を済ませる
stage_loader_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        # 待たずに始めておく
        Preparing := spawn{PrepareStage(2)}
        PlayIntro()
        # もう終わっていれば、すぐに結果が返る
        ObjectCount := Preparing.Await()
        Print("stage ready: {ObjectCount} objects")

    PlayIntro()<suspends>:void =
        Sleep(3.0)

    PrepareStage(Level:int)<suspends>:int =
        Sleep(2.0)
        Level * 10
```

## 動きと注意点
終わったあとに`Await()`しても、結果はすぐに返ります。何度呼んでも、別々の場所から待っても同じ値です。イベントのように、待ち始めるのが遅くて取りこぼすことはありません。

外から止める関数は、v44.10のdigestにはありません。`race`で`Await()`の側を打ち切っても、止まるのは待つことだけで、処理は最後まで進みます。途中で止めたい処理は、中止の`event`と本体を`race`させる関数を作り、それを`spawn`します。

`spawn`した処理は、始めた側が途中で止められても、一緒には止まりません。`component`と一緒に終わらせたいなら、`OnSimulate`の中で`branch`を使い、`OnSimulate`の最後に`Sleep(Inf)`を置くなどして待ち続けます。

`OnSimulate`が先に終わると、`branch`の処理が続くかどうかは「Verse VMを使用」の設定で変わります（v44.10）。オフなら、`branch`を書いた関数が終わった時点で止まります。オンなら、その関数を呼んだタスクが終わるまで続きます。

## 宣言
```verse
task<native><public>(t:type) := class<abstract><final>(awaitable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Concurrency/task:)Concurrency_task_Variance_Inherited<private>():tuple(t) = external {}

    (/Verse.org/Concurrency/task:)Concurrency_task_Variance<private>():tuple(t) = external {}

    Await<native><override>()<suspends>:t
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Await` | 処理が終わるまで待ち、その戻り値を返します |

## 関連
- [eventとtaskの意味](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
- [spawn](../../../verse-language/spawn.md)
