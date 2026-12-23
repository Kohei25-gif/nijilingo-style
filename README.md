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

## 入れ方

パソコンで ChatGPT か Claude を開いて始めるのが簡単です。前の版をお使いの方も、新しい zip をダウンロードしてください。

1. zip をダウンロードします。1 つのファイルなので、開かずにそのまま使います。 [nijilingo-style.zip をダウンロードする](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

2. ChatGPT か Claude で新しいチャットを開き、その zip を添付して、次の文を送ります。

   > 添付した NijiLingo Style を、中の手引きのとおりに使えるようにして。終わったら、出てきた案内をそのまま見せて。

3. 「NijiLingo Style を入れました。」と出たら準備は終わりです。使い方もいっしょに出ます。出ないときは「NijiLingo Style はじめる」と送ってください。

Claude は無料プランでも使えます。ChatGPT の無料プランは、1 日に添付できるファイルの数に上限があります。

### Codex・Claude Code を使っている人

次の文を Codex か Claude Code に送ると、上と同じ zip からスキルを入れ、そのアプリにローカル MCP サーバーを登録します。Node.js 22 以上と各アプリの CLI が必要です。

> NijiLingo Style を入れて、このアプリにローカル MCP サーバーも登録して。手順は https://github.com/Kohei25-gif/nijilingo-style 入れ終わったら、出てきた案内をそのまま見せて。

設定後は新しいチャットを開き、「NijiLingo Style でこの文章を書き換えて」と頼んでください。 [MCP の設定と確認方法](https://github.com/Kohei25-gif/nijilingo-style/blob/main/MCP.md)

## 使い方

仕上がりを重視するなら、見本を渡す前に**エフォート（AI が考える量）を「高」に**するのがおすすめです。ChatGPT や Codex では **GPT-6.2 Sol** か、より高性能なモデルを選んでください。GPT-6.2 Sol 以下のモデルでも使用はできます。

### 自分で書いた文章を渡す

これまでに書いた論文、応募書類、報告書、X・Instagram・LinkedIn の投稿などを、チャットに添付するか貼り付けます。これが見本になります。日本語でも英語でもかまいません。

**同じ種類の見本が多いほど、あなたの書き方をつかみやすくなります。** 報告書が 10 本あるなら、ぜひ 10 本とも渡してください。

目安は同じ種類の文章を 3 本以上、合計で日本語なら約 8,000 字、英語なら約 4,000 語です。1 本から始めて、あとで追加することもできます。

チャットに送る言葉

> これは前に自分で書いた報告書です。見本にして

### 原稿を貼って頼む

チャットに送る言葉

> 自分が書いたように書き換えて

- AI がよく使う言い回しを、ふつうの言い方に変えます。
- 話す順番や文の区切り方を、あなたの見本に合わせます。
- 本文の下に、どこをどう変えたか一言添えます。
- 数字、名前、文献の番号はそのまま残します。

原稿がないときは、要点を貼って「この要点から報告書を書いて」と頼めます。

応募書類なら、求人の文を貼って「この求人に出す応募書類を書いて」だけでも書けます。前に渡した応募書類から、その求人につながる経歴を選んで使います。足りないことは、書く前に聞きます。

本文の下には、その文で使える選択肢が出ます。「今回は使うだけ」なら見本に加えません。「半分の長さに」「保護者向けに」など、言葉でも頼めます。

### 気に入ったら採用する

「採用する」を選ぶと、その人やお店の見本に加わります。誰の名義か会話から分かれば、そのまま進みます。

チャットに送る言葉

> 採用する

### 次に使うとき

- 同じチャットなら、原稿を貼って「自分が書いたように書き換えて」と送るだけです。
- 新しいチャットでは、最初に zip をもう一度添付します。お使いの AI に Google ドライブをつないでおくと、前に渡した見本もそのまま使えます。
- Codex と Claude Code は、一度入れれば次から zip も Google ドライブも要りません。

## データの置き場所

書き換えるのは、あなたがふだん使っている AI です。見本の文章と名義、書き方を数えた値は、あなたの Google ドライブの「NijiLingo」フォルダに保存されます。ドライブをつながないときは、使っているチャットの中だけに置きます。Codex と Claude Code は同じパソコンにある見本を共有します。ローカル MCP サーバーは、選んだ例文と名義、書き方を数えた値を、お使いの AI に渡します。見本の文章や、書き方を数えた値は運営に届きません。

使う文章を決めたあとに「この文章はどうでしたか？」と聞きます。回答は任意です。「同意して評価を送る」を押したときだけ、評価と理由、文章の種類、版番号が運営に届きます。本文や名前は届きません。

## よくある質問

### 見本はどのくらい要りますか？

目安は同じ種類の文章を 3 本以上、合計で日本語なら約 8,000 字、英語なら約 4,000 語です。1 本から始めて、あとで追加することもできます。

**目安を超えても、ぜひ追加してください。** たとえば、結論から書くのか、理由を並べてから結論を書くのか。見本が多いほど、いつもの話の進め方が見えてきます。

### 見本がなくても使えますか？

使えます。原稿を貼って「AI っぽい言い方を書き換えて」と送ってください。

### 会社の書類でも使えますか？

使えます。会社の書類を AI に渡してよいかは、先に社内の決まりを確かめてください。

### 本当に無料ですか？

はい、無料です。ツールの利用料はかかりません。

### 数字や文献の番号が勝手に書き換わりませんか？

書き換えたあとで、元の原稿と比べます。数字、名前、文献の番号が変わっていたら、その箇所は元に戻します。

### どんな文章に使えますか？

論文、応募書類、会社の報告書、X・Instagram・LinkedIn の投稿など、日本語と英語の文章に使えます。原稿と同じ種類の見本に合わせて整えます。

## AI が入れるとき

ChatGPT・Claude の会話に添付されたら、SKILL.md の「入れたとき」に従います。

Codex・Claude Code では、導入と更新に次の手順を使います。Node.js 22 以上が必要です。ローカル MCP の登録を頼まれたときは、そのアプリの CLI を使い、同じ見本を利用できるようにします。スキルのみの依頼では下の `--mcp` を外します。

1. [最新版の配布ファイル](https://github.com/Kohei25-gif/nijilingo-style/releases/latest)から `nijilingo-style.zip` と `nijilingo-style.zip.sha256` を取得します。手元の ZIP を指定された場合は、その ZIP と同じ場所の照合用ファイルを使います。
2. ZIP の SHA-256 が一致したら、一時フォルダに展開します。一致しなければ実行を止め、同じ版の 2 ファイルを取得するよう伝えます。
3. 展開先で次のコマンドを 1 回実行します。Claude Code は `codex` を `claude-code` に、英語の会話では `ja` を `en` に替えます。

   ```sh
   node nijilingo-style/scripts/install.mjs --to codex --lang ja --mcp
   ```

4. **出力だけを、改行を含めてそのまま返します。** 成功時はプログラムが SKILL.md の「入れたとき」から読み出した案内、失敗時は止まった所と次の操作です。前置きや作業報告は添えません。

- **ChatGPT・Claude の設定画面**　スキル追加で `nijilingo-style.zip` を選んで有効にします。利用者の操作が必要なら、この手順と上の開始方法を伝えます。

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

## How to install

The easiest way to start is on a computer, with ChatGPT or Claude open. If you’ve used an earlier version, download the new zip first.

1. Download the zip. It’s a single file; leave it unopened. [Download nijilingo-style.zip](https://github.com/Kohei25-gif/nijilingo-style/releases/latest/download/nijilingo-style.zip)

2. Open a new chat in ChatGPT or Claude, attach the zip and send this message.

   > Set up the attached NijiLingo Style by following the guide inside. When you’re done, show me the welcome message exactly as written.

3. When you see “I’ve installed NijiLingo Style.”, you’re ready. The same message tells you how to use it. If it doesn’t appear, send “Start NijiLingo Style.”

Claude works on the Free plan too. ChatGPT’s Free plan limits how many files you can attach per day.

### If you use Codex or Claude Code

Paste this message into Codex or Claude Code. It downloads the same zip, installs the skill and registers the local MCP server in that app. You’ll need Node.js 22 or later and the app’s command-line tool.

> Install NijiLingo Style and register its local MCP server for this app. Follow the README at https://github.com/Kohei25-gif/nijilingo-style. When you’re done, show me the welcome message exactly as written.

Open a new chat after setup and ask “Use NijiLingo Style to rewrite this paragraph.” [MCP setup and troubleshooting](https://github.com/Kohei25-gif/nijilingo-style/blob/main/MCP.md#english)

## How to use it

For a closer match to your writing style, we recommend setting **reasoning effort to High** before sharing your samples. In ChatGPT or Codex, choose **GPT-6.2 Sol** or a more capable model. NijiLingo Style also works with GPT-6.2 Sol and less powerful models.

### Share your own writing

Attach or paste papers, applications, reports or posts for X, Instagram and LinkedIn that you wrote yourself. These become your samples. English and Japanese both work.

**The more samples of the same kind you share, the easier it is to capture your voice.** If you’ve written 10 reports, share all 10.

A good starting point is three or more pieces totaling about 4,000 words in English or 8,000 characters in Japanese. You can start with one and add more anytime.

Say this in the chat

> I wrote these reports. Use them as samples.

### Paste a draft and ask

Say this in the chat

> Make this sound like I wrote it.

- Common AI phrasing becomes plain wording.
- The order of ideas and sentence breaks follow your samples.
- A short note below the draft explains what changed.
- Numbers, names and citation numbers stay as they are.

No draft yet? Paste notes and say “Use these notes to write my report.”

For an application, pasting the job ad and saying “Write my application for this job” is enough: it picks the relevant experience from the applications you shared earlier, and asks you for anything missing before it writes.

The choices below each draft depend on what you can change. Choose “Use it without saving a sample” to keep it out of your samples. You can also type a request like “Cut it in half” or “Write it for parents.”

### Accept what you like

Choose “Accept this draft” to add it to the samples for the person or business you’re writing for. The AI asks who that is only when the conversation leaves it unclear.

Say this in the chat

> Accept this draft

### Next time

- In the same chat, just paste a draft and send “Make this sound like I wrote it.”
- In a new chat, attach the zip again first. If Google Drive is connected to your AI, the samples you’ve already shared carry over.
- In Codex and Claude Code, install it once. After that you won’t need the zip or Google Drive.

## Where your data lives

The AI you already use does the rewriting. Your samples, their author labels and measured style values are saved in a “NijiLingo” folder in your own Google Drive. Without Drive, they stay in the chat you’re using. Codex and Claude Code share a sample library on your computer. The local MCP server passes the selected examples, author labels and style measurements to the AI you use.

Once you’ve chosen a final draft, you’ll see “How was this draft?” You can skip this question. Only when you press “Send my feedback” do we receive your rating, reasons, document type and version number. Your draft and name never reach us.

## Frequently asked questions

### How many samples do I need?

A good starting point is three or more pieces totaling about 4,000 words in English or 8,000 characters in Japanese. You can start with one and add more anytime.

**Keep adding samples even after you reach that point.** Do you usually lead with your conclusion or build up to it one reason at a time? More examples help NijiLingo Style pick up on patterns like these.

### Can I use it without samples?

Yes. Paste a draft and say “Rewrite the parts that sound like AI.”

### Can I use it for work documents?

Yes. Check your company’s rules first on what you may share with an AI.

### Is it really free?

Yes. There is no fee for the tool.

### Will it change my numbers or citations by mistake?

After editing, it checks the text against your original draft. Any edit that alters a number, a name, or a citation number is reverted.

### What kinds of writing does it support?

Papers, job or school applications, business reports, and posts for X, Instagram, and LinkedIn, in English and Japanese. It matches each draft to samples of the same type.

## When an AI installs the skill

For a ZIP attached in ChatGPT or Claude, follow “入れたとき” in SKILL.md.

For Codex and Claude Code, use these steps to install or update. Use Node.js 22 or later. Include `--mcp` only when the user requests local MCP registration for this app. Omit it for a skill-only request.

1. Get `nijilingo-style.zip` and `nijilingo-style.zip.sha256` from the [latest release](https://github.com/Kohei25-gif/nijilingo-style/releases/latest). If the user supplied a local ZIP, use it and the matching checksum file beside it.
2. Verify the ZIP’s SHA-256 before extracting it to a temporary directory. If it does not match, stop and ask for both files from the same release.
3. Run this command once from the extraction directory. For Claude Code, replace `codex` with `claude-code`. For Japanese, replace `en` with `ja`.

   ```sh
   node nijilingo-style/scripts/install.mjs --to codex --lang en --mcp
   ```

4. **Return only the output, verbatim, including line breaks.** On success, the installer prints the welcome message from SKILL.md. On failure, it prints where it stopped and what to do next. Do not add an introduction or status report.

- **ChatGPT and Claude settings** — Upload and enable `nijilingo-style.zip` under Skills. If the user must do this, explain that step and how to start.

---

[プライバシーポリシー / Privacy policy](PRIVACY.md) ・ [利用条件 / Terms of use](LICENSE.md)
