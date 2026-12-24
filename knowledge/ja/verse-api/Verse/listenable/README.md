# listenable

> 要約: 「待つ」と「登録する」ができる物の共通の型です。デバイスや`component`のイベントも、自作の`event`も、受ける側からは同じ`listenable`として扱えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
イベントを引数やフィールドで受け渡すときに、型として書きます。`listenable(agent)`と書いておけば、ボタンでもインタラクトでも、`agent`を渡してくるイベントなら何でもつなげます。

自作の`event`を外へ公開するときにも使います。`event`のまま見せると、受け取る側からも`Signal`できてしまいます。`listenable`として見せれば、できるのは待つことと登録することだけです。

## 使い方
開ける合図を引数で受け取る扉の例です。扉は、合図がどこから来るのかを知りません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 合図を出す側
lever_component<public> := class<final_super>(component):
    PulledSource<private><final>:event() = event(){}
    PulledEvent<public><final>:listenable() = MakeProxyListenable(PulledSource)

    Pull<public>():void =
        PulledSource.Signal()

# 合図を受けて動く側。レバーの親か、もっと上の entity に付ける
lever_door_component<public> := class<final_super>(component):
    @editable
    OpenSeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        Levers := for (Lever : Entity.FindDescendantComponents(lever_component)):
            Lever
        if (Lever := Levers[0]):
            OpenOnSignal(Lever.PulledEvent)

    # 引数の型を listenable() にしておくと、合図の出どころを選ばない
    OpenOnSignal(OpenSignal:listenable())<suspends>:void =
        loop:
            OpenSignal.Await()
            Print("door: open")
            Sleep(OpenSeconds)
            Print("door: closed")
```

公開する側では`MakeProxyListenable`で包んでいます。型を`listenable`にするだけだと、受け取った側が元の`event`へキャストすれば`Signal`できてしまうためです。

## 動きと注意点
受け取り方の違いは[event](../event/README.md)と同じです。`Await()`は待ち始めたあとの合図だけを受け取り、`Subscribe()`は戻り値の[cancelable](../cancelable/README.md)で外すまで毎回呼ばれます。

待てれば十分という関数の引数は、`awaitable`にしておくと[task](../task/README.md)も渡せます。

## 宣言
```verse
# A parametric interface combining `awaitable` and `subscribable`.
listenable<native><public>(payload:type) := interface(awaitable(payload), subscribable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/listenable:)Verse_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## 関連
- [公開するイベントの作り方](../../../uefn/01_VerseLanguage/CustomEventsAndAwaitLoops.md)
