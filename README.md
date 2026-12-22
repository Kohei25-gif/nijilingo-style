# [NijiLingo Style](https://kohei25-gif.github.io/nijilingo-style/)

## AIに書かせた書類や課題、論文を、そのまま出せなかったことはありませんか。

論文、応募書類、会社の書類などの長い文章を、自分が書いたように、AIっぽくなく作れる無料のツールです。

[nijilingo-style.zip をダウンロードする](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

ChatGPT・Claude・Codex などに入れて、会話の中で使います。

## 同じ内容でも、書く人によって順番と区切り方が違います

たとえば「作業を早く終わらせた」と伝えるとき、3人の書き方はこう変わります。

**結論から書く人**　`結論` `理由`　2文

> 予定より2日早く終わりました。<br>
> 先に手順をまとめたのが効きました。

**理由から書く人**　`理由` `結論`　2文

> 先に手順をまとめておきました。<br>
> おかげで、予定より2日早く終わりました。

**一文にまとめる人**　`理由` `結論`　1文

> 先に手順をまとめたことで、予定より2日早く終えることができました。

NijiLingo Style はこうした「どこから話すか」「どこで文を切るか」というあなたのクセに合わせて文章を整えます。

## 使い方

### 見本を渡す

論文、応募書類、報告書、X・Instagram・LinkedIn の投稿など、これまで自分で書いた文章を見本として渡しておきます。日本語と英語に対応しています。

### あなたの書き方にする

メモや要点から書かせることも、AIに書かせた原稿を渡すこともできます。どちらも、読みづらい表現や、AIがよく使う決まった言い回しを書き換えます。そのあと、結論から書くか理由から書くか、どこで文を切るかなどを、同じ種類の見本に合わせます。変えた所は前と後を並べて見られます。数字・名前・文献の番号が変わった所は、自動で元に戻します。結果のあとに「もっと自分の書き方に寄せる」「もう少し元の原稿に近づける」と送ると、どちらかへ一段ずつ動かせます。

### 原稿を見本に加える

できあがった原稿を「採用する」と伝えると、その原稿も新しい見本に加わります。

## データの置き場所

ふだん使っている ChatGPT や Claude にスキルとして入れて、会話の中で使います。動かすのはあなたのチャットの AI です。

渡した見本の文章と、書き方を数えた値は、あなたの Google ドライブの「NijiLingo」フォルダに保存されます。作った側には届きません。

## 入れ方

### AI に入れてもらう

Codex や Claude Code など、ファイルを扱える AI のチャットに、この 1 文を貼って送ります。

```
NijiLingo Style を入れて。https://github.com/Kohei25-gif/nijilingo-style 入れ終わったら、入れたことと使い方を教えて。
```

入れ終わると、AI が「NijiLingo Style を入れました。」と知らせて、使い方を案内します。

### ChatGPT・Claude の画面から入れる

1. 下のリンクから `nijilingo-style.zip` をダウンロードします。
2. ChatGPT または Claude の「スキル追加」画面を開き、ダウンロードしたファイルを選びます。
3. 会話に「NijiLingo Style はじめる」と送ると、使い方の案内が出ます。

**必要なもの**：Node.js 22 以上を動かせる作業場所、Google ドライブの接続

[nijilingo-style.zip をダウンロードする](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

## AI が入れるとき

渡された `nijilingo-style.zip` または[最新版の配布ファイル](https://github.com/Kohei25-gif/nijilingo-style/releases/latest)を使います。ダウンロードしたら同じ版の `.sha256` と照合します。作業場所では Node.js 22 以上を使います。

- **Codex**　ZIP 内の `nijilingo-style/` を `~/.agents/skills/` に置きます。すでに `$CODEX_HOME/skills/`（標準は `~/.codex/skills/`）にある場合はそちらを使い、二重に入れません。
- **Claude Code**　同じフォルダを `~/.claude/skills/` に置きます。見つからないときは `/reload-skills` を使います。
- **ChatGPT・Claude の設定画面**　スキル追加で `nijilingo-style.zip` を選んで有効にします。利用者の操作が必要なら、この手順と上の開始方法を伝えます。
- **Dot などのプラグイン対応環境**　[プラグイン用 ZIP](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style-plugin.zip) を使います。プラグインの設定開始と最初の頼み方は同梱の `skills/nijilingo-style/SKILL.md` に従います。

**入れ終わったら、SKILL.md の「入れたとき」の文をそのまま言う。** スキルを確認できたときだけ完了を伝えます。入れられなかったときは止まった所と次の操作を伝えます。

## よくある質問

**本当に無料ですか？**

はい、無料です。ツールの利用料はかかりません。

**数字や文献の番号が勝手に書き換わりませんか？**

書き換えたあとで、元の原稿と比べます。数字、名前、文献の番号が変わっていたら、その箇所は元に戻します。

**どんな文章に使えますか？**

論文、応募書類、会社の報告書、X・Instagram・LinkedIn の投稿など、日本語と英語の文章に使えます。原稿と同じ種類の見本に合わせて整えます。

---

## Have you ever hesitated to submit a document, an assignment, or a paper that AI wrote for you?

A free tool for writing long documents, such as papers, applications, and work reports, in your own style, without sounding like AI.

[Download nijilingo-style.zip](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

Add it to ChatGPT, Claude or Codex and use it right in your chat.

## Even with the same facts, people order and split sentences differently

Here is how three different people might report finishing a task early:

**Result first**　`Result` `Reason`　2 sentences

> We finished two days early.<br>
> Writing the steps down first made the difference.

**Reason first**　`Reason` `Result`　2 sentences

> We wrote the steps down first.<br>
> Because of that, we finished two days early.

**One sentence**　`Reason` `Result`　1 sentence

> By writing the steps down first, we were able to finish two days early.

NijiLingo Style matches these habits (what you state first, and where you break a sentence) based on your own writing.

## How to use it

### Share your samples

Provide pieces you have already written: papers, applications, reports, or posts for X, Instagram, and LinkedIn, in English or Japanese.

### Get it in your style

Start from rough notes, or hand over a draft that AI wrote for you. Either way, it first rewrites awkward wording and common AI phrasing. Next, it adjusts the order of ideas and sentence breaks to match your samples of the same document type. You can view every change side by side. If a number, name, or citation number changes, it is reverted automatically. After a result, send “Make it sound more like me” or “Bring it closer to my original draft” to move it one step either way.

### Save what you keep

When you tell the chat to accept a finished draft, it is added to your samples.

## Where your data lives

You add NijiLingo Style as a skill inside the ChatGPT or Claude chat you already use. Your own chat AI runs it.

Your writing samples and measured style values are saved in a “NijiLingo” folder in your Google Drive. Nothing is sent to the creators.

## How to install

### Ask your AI to install it

In a chat with an AI that can handle files, such as Codex or Claude Code, paste and send this message.

```
Install NijiLingo Style from https://github.com/Kohei25-gif/nijilingo-style. When you’re done, tell me it’s installed and how to use it.
```

When it’s done, the AI says “I’ve installed NijiLingo Style.” and explains how to use it.

### Install it from the ChatGPT or Claude settings

1. Download `nijilingo-style.zip` using the link below.
2. Open the skill upload screen in ChatGPT or Claude and select the file.
3. Send “Start NijiLingo Style” in a chat to see how to use it.

**Requirements**: An environment that can run Node.js 22 or later, and a connected Google Drive.

[Download nijilingo-style.zip](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

## When an AI installs the skill

Use the supplied ZIP or [the latest release](https://github.com/Kohei25-gif/nijilingo-style/releases/latest). Check downloads against the matching `.sha256` file. Use Node.js 22 or later.

- **Codex** — Place the `nijilingo-style/` folder in `~/.agents/skills/`. If already installed in `$CODEX_HOME/skills/` (normally `~/.codex/skills/`), use that location to avoid a duplicate.
- **Claude Code** — Place the folder in `~/.claude/skills/`. Use `/reload-skills` if needed.
- **ChatGPT and Claude settings** — Upload and enable `nijilingo-style.zip` under Skills. If the user must do this, explain that step and how to start.
- **Plugin hosts such as Dot** — Use `nijilingo-style-plugin.zip`. Setup points to `skills/nijilingo-style/SKILL.md`.

Once installation is confirmed, quote the English message under “入れたとき” in SKILL.md exactly. If installation failed, explain what happened and what to do next.

## Frequently asked questions

**Is it really free?**

Yes. There is no fee for the tool.

**Will it change my numbers or citations by mistake?**

After editing, it checks the text against your original draft. Any edit that alters a number, a name, or a citation number is reverted.

**What kinds of writing does it support?**

Papers, job or school applications, business reports, and posts for X, Instagram, and LinkedIn, in English and Japanese. It matches each draft to samples of the same type.

---

[プライバシーポリシー / Privacy policy](PRIVACY.md) ・ [利用条件 / Terms of use](LICENSE.md)
