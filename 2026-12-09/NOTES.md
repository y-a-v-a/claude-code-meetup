# Amsterdam 2026-12-09

## meta information

- Location: https://luma.com/claude-x37l
- Title "Year in Review"
- 2 speakers, 1 panel conversation
- organized by Vincent Bruijn and Sohan Maheshwar
- Parool Theater room at The Social Hub Amsterdam City


- agenda
  - speakers
    - Lili Telek
    - Vincent Bruijn
  - break
  - panel conversation
    - Bauke Brenninkmeijer
    - Marrallisa Kreijkes
    - Evgeny Ter-Avakyan


### Sohan bio info

- Started career building mobile phone apps
- ⁠Has been working in AI & Cloud since 2017, including in the Amazon Alexa team
- ⁠Currently works at AuthZed - a startup building authorization software
- ⁠Claude Community Ambassador since Oct 2026
- ⁠Likes playing frisbee, trivia, and visual arts


## Panel conversation

### Brief

> Hi! A quick brief about next Wednesday's Claude Community Meetup. Great that you're joining the panel discussion / conversation. Besides you, I've also invited Bauke Brenninkmeijer and Marralissa Kreikers. Bauke and Marrallisa both spoke at one of my earlier meetups and are deep into AI. 
>
> I'll ask you to look back on what 2026 brought you in terms of AI: what you learned, and what you didn't expect or what surprised you. That can be about your immediate work environment or in a broader sense. I'll also put a few statements to you to draw out some of your views on 2027. I hope that will lead to an exchange of ideas with the other panelists and the audience.
>
> Maybe you already have some ideas, or a good opener of your own. I don't need to know those in advance, but at least now you know roughly what to expect.

### Teaser topics

- What thing was hard to wrap your head around and took you a while before you understood how to use it?
- What was your biggest annoyance the past months around AI use in general and with Claude in particular?
- If you look around in your working place, or among colleagues or friends, what stood out in relation to AI?

---


## talk Vincent

remark from claude: the notes ask for 5 or 6 key moments, but there are 9 topics. I made all 9 (32 talk slides). That is a lot for one talk. The thinnest are "Fable and Opus 5" and "Loop engineering"; cutting or merging those two gets you to 7.

remark from claude: there is no talk title in the notes. I used "My 2026 with Claude" as a working title.

remark from claude: there are no takeaways in the notes. I drafted three on the last talk slide (keep your sessions, ask for more, build less). They are my reading of your notes, so check that they are yours.

remark from claude: the technical / non-technical split is only filled in for 4 of the 9 topics (ambition, Opus 5.5, keep your sessions, skills). On the other 5 one of the two audiences gets nothing explicit. The outline slide now promises it "where I can".

remark from claude: the old "I am often wrong" (Boris Cherny) moment is no longer in these notes, so I removed that slide. It is still in git history if you want it back.

remark from claude: image spots I left open, in order of value: (1) Mould on your screen, (2) Session Bench report, (3) Pedro and your status line, (4) an Opus 5 answer, (5) stern code review output, (6) a Peter de Rijcke work, (7) a meetup photo. If you only have time for two, do 1 and 2. Delete the slides whose spot you do not fill.

- Make a presenatation based on 5 or 6 key moments of the past year (2026) and use these to tell something both technical and nontechnical about Claude use.
- what it brought me
  - from a technical perspective
  - from a functional perspective

### What was 2026

remark from claude: I moved grill-me to the skills chapter (topic 7). Here it sat between the timeline and "ambition" without a link to either.

remark from claude: the tweet slide has no opinion of yours yet. One sentence on which month you recognize most, or disagree with, would make it yours instead of Matt's.

- Matt Pocock tweet which summarizes 2026 (from Nov 16th 2026)
  - something for 1 slide at the beginning
  - then the SVG of the timeline
  - grill-me skill
    - technical
      - I hardly copy or download skills, when I see an interesting one, I rebuild it in a session to make it mine.
    - non-technical
        - I don't use it often, but it shaped my thinking about skills

### topic: ambition

remark from claude: "I find it hard" is the honest core of this topic, but the notes do not say why it is hard. One concrete example of a moment where you aimed too low would carry the whole chapter.

remark from claude: the "technical" point (think of bigger projects) is not technical. A truly technical angle is in your own note: you shipped Swift apps without being able to review the Swift. What did you do instead of reading the code?

remark from claude: name the macOS apps here (Mould, Pedro, Twain). They come back in topics 3 and 6, so it ties the talk together.

- be more ambitious blogpost (13 October 2026)
  - https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/
  - I am trying this, and I find it hard.
    - even though the article suggests different directions of being more ambitious, I find it hard to apply.
    - Bigger projects, raising the bar: I built several MacOS apps because I liked them, and they were ambitious as I had to offload basically all implementation details. THe prompts were very intentional and hardly technical, because I don't know Swift.
    - slide 1:
      - "We're not ambitious enough"
        - Speed: the same work, faster.
        - Altitude: ask for the outcome, not the task.
        - Depth: do the task the way the best expert in the field would.
        - Range: bring in more fields than was ever economical before.
    - slide 2:
      - People have always been capped by what they believe is possible, and they trust themselves only in narrow disciplines.
    - slide 3:
      - believing you can do more leads to doing more
        - Believe it is possible
        - Watch someone else do it
        - Give yourself permission to fail
      - This is an old problem, but it matters more when capabilities jump every few weeks.
    - Technical
      - I'm doing my best to think of projects that require more effort and result in more than I would have expected
    - Non-technical
      - I am trying to add challenges to the prompt like "do your best to amaze me"

### topic: Fable and Opus 5

remark from claude: this is thin: four dates and one remark. There is nothing here for either audience to take home. Either add what Fable changed for you and one real example of Opus 5 being hard to follow, or merge this into the Opus 5.5 topic as the "before".

remark from claude: the tweet says "Opus 5 speaks incomprehensibly". You can point back to it; it shows you were not the only one.

- the release of Fable
  - Initial release June 9, 2026
  - Fable 5.1: Sept 1, 2026
  - Fable 5.2: Nov 9, 2026
  - Opus 5: July 2026
    - phfiew, that was a hard model to communicate with...

### topic: Opus 5.5

remark from claude: this is the strongest topic: a date, a story, a real prompt and a lesson for both audiences. It needs a real picture of Mould; without it the audience has to imagine the best part.

remark from claude: "a weird requirement from my side" is vague. Say what the requirement was, otherwise the technical lesson does not land.

remark from claude: the prompt slide shows your prompt word for word, including the typo "specifc". I kept it because it is the original; fix it if you prefer.

remark from claude: "She will deliver": on the slide I wrote "a colleague who will deliver".

- the release of Opus 5.5 (sept 2026)
  - release date: Sept 22, 2026
  - Opus is such a good model. I love it. It's kind and it works hard, and it delivers.
  - On Sept 26 I built Mould, a MacOS app that renders mould on your screen, just to be ahead of the risk of getting brainrot, your screen will start rotting.
  - Non-technical
    - Use the "/goal" trigger in your prompt, but, you need to be explicit in what you expect. Consider it as a full project kickoff brief you give to a colleague with the expectation that she will deliver the task end to end. So, this means that one also needs to be explicit in that the task output has been reviewed and validated.
  - Technical
    - The main goal was met in 23 minutes, but afterwards we spent at least an hour to fix one nitty gritty detail around making screenshots... This had to do with a weird requirement from my side and an unclarity of how certain MacOS Swift implementation details worked.

Original prompt:

> /goal I want a MacOS swift application that renders a slowly growing mould on top of your screen, partly transparent, but slowly claiming screen real-estate. A specifc key combination clears the mould; as a warning you've been behind your screen too long; say it slowly grows within the span of 1 hour. Mimic mould on oranges or strawberries, with their specific color; go wild in making it look as real as possible. I think it should be possible to make it as a front-most layer (of course just behind the screensaver; activating the screensaver or locking the screen should also reset the mould growth). Make any decision to your own judgement but keep in mind that it would be greatest if a user would say "ieuw! that's mouldy!" so a laugh is OK, because the idea is fun but also because the implementation is very very good. feel free to use some Ui library, if there is. write tests where applicable, use the command line tools over xcode ui as much as possible.

### topic: Loop engineering

remark from claude: this is one line. I filled the slide with how you described Vana in the June deck (makes art, a different model judges, you confirm) and reused two Vana screenshots from that deck. What is missing: what you learned from building a loop, and something for the non-technical listener.

remark from claude: the tweet calls loop engineering the "vaguepost of the year". You could use that: here is what it meant in practice for me.

- Loop engineering (spring 2026)
  - I built an art creation loop called Vana
  

### topic: keep your sessions

remark from claude: the richest topic, good for the technical audience. But there is no single concrete finding from Session Bench. One number or one literal recommendation it gave you makes "it was harsh on me" believable.

remark from claude: say in one line what Session Bench is and where to get it. Half the room will want to try it.

remark from claude: "makes you a better prompter" and "this all leads to" overlap (cost, quality and repetition appear in both). I made two slides; consider dropping one.

remark from claude: for non-technical people: they do not have Claude Code sessions. Is there an equivalent for claude.ai chat users (reading back old chats)? If so, say it, otherwise this topic is technical only.

remark from claude: I wrote that the setting stops old sessions from being cleaned up. I did not state the default period, because I did not verify it.

- setting `cleanupPeriodDays` to 999999 was a very good decision
  - I set this value back in Nov 2025 already
  - it helped me during the year to better understand how I was prompting and how I should change it
  - Technical
    - Session Bench is a tool I used twice this year to have my prompting analyzed
    - I was able to track down my project process and prompting evolution
      - This was of course partly because of models changing over the months.
      - and partly because I learned better or other ways to meet my goal.
      - these statistics are from real day-to-day usage, and I'm still learning too
        - Session Bench was harsh on me and gave recommendations I need to work on for the coming months
    - But why? What for?
      - I think reviewing your own prompting habits
        - makes you a better prompter
          - your intentions become clearer for the model
          - you utilze your tokens more efficient
          - you use prompt caching more efficient, which saves tokens/cost
          - the output will be checked better before it's committed, so better quality of delivery
          - less repitition in prompts when you put the right information in CLAUDE.md or AGENTS.md
          - keep the context cleaner when allowing subagents to do the heavy reading work
      - This all leads to
        - less repitition of instructions
          - so more autonomy for the model/agent
        - less cost
        - higher quality output
        - It's like educating your colleague to work more autonomously and more cost efficient resulting in better output. It's basically a management classic.
        - I need to improve on this.
  - Non technical
    - looking back at your older work with Claude can learn you how you changed your prompting, gives you material for analysis

### topic: tools I built and still use

remark from claude: the question is good, but the answer is only a list of three names. The value for the audience is why these three survived (daily need? small scope? you are the only user?). That is the lesson and it is not in the notes.

remark from claude: say in one line what Pedro does. "Brute-force architecture" does not explain it to someone who has never seen it.

remark from claude: "Steve Yegge built 5": I could not verify the number. Check it before you say it on stage.

remark from claude: nothing here for the non-technical listener yet. A possible angle: the same goes for prompts, projects and skills in claude.ai, most are made once and never used again.

- Developers are just as eager as LLMs to build stuff
  - how many Software Factories have been built the past year?
    - Steve Yegge built 5 different ones
  - How many Github projects start with great energy but die a silent death
  - that made me ask: which software project have I built over the past year that I still actively use?
    - Pedro MacOS app (Pedro: brute-force architecture)
    - my claude code status line! I've improved it over months
    - Twain the markdown reader


### topic: skill I still use

remark from claude: check the date. As far as I know Skills were first introduced in October 2025, and December 18, 2025 is when Anthropic published them as an open standard (your timeline SVG also says "Agent Skills standard"). The slide follows your note ("launched"); verify before the talk.

remark from claude: the heading says "skill I still use" but the real message is "use few skills". I made that the last slide of the chapter. Consider leading with it.

remark from claude: you call stern code reviewer an edge case yourself (models already review well, the skill only fixes the output format). That is a useful, honest point. It is in the speaker notes now; it could be on the slide.

remark from claude: optional extra image: one social preview image made by the skill. I did not make a slide for it.

- March 2026: skills mainstream breakout (though launched on Dec 18 2025 by Anthropic)
  - October 22, 2026: Anthropic donated the standard to the Linux Foundation's Agentic AI Foundation (AAIF) - it's a mature spec now
  - technical
    - stern code reviewer
      - simple idea, taken from a tweet
      - I have been refining it only a few times
      - it's simple, straight and covers most relevant topics
      - I also offload it to trigger by Claude and then immediately rework the outcome to its own judgement
  - non-technical
    - be careful in overloading your context with skills
      - it can lead to bloat, fuzzyness and bad performance due to context rot
      - be very selective in what operational task you want a skill to do
      - models are so capable already that for general recurring tasks you can just ask it to do something in more abstract terms
      - if you have a very specific use case or a specific recurring task, make it a skill
        - I use "social preview" skill to let Claude make images for social media for code repos
        - "stern code reviewer" is an edge case actually, as models are good in doing code reviews already, though this one is configured to format its output specifically

### topic: What could 2027 bring

remark from claude: the audience does not know who Peter de Rijcke is or why there is an archive. Add one sentence, and show one work.

remark from claude: the heading promises a look at 2027, the content is one project plan. That is fine, but say so: "this is what I want from 2027". The panel covers the broader outlook.

- Peter de Rijcke apps and archive, the promise for 2027
  - combining it all, working on:
    - MacOS app to tag images
    - an agent to upload to the Omeka Archive
    - Fable/Opus combo to build great features
    - python scripts to make usefull filter/bucketing tools
  - future:
    - a fully autonomous agent which I can feed an image and will end up in the archive after the agent enriched it with meta data and validated its correctness
    - fine tune an existing image model in identifying Peter de Rijcke's works

### topic: ambassadorship

remark from claude: this overlaps with three slides in the meetup frame: "ambassador", "future-meetups" and "call-for-speakers". Keep it short, or drop it from the talk and say it on those slides.

remark from claude: "6 meetups planned" versus the future-meetups slide, which shows one Amsterdam date (Feb 17, 2027). Mention the other dates or say they follow.

- will continue in 2027!
  - I've planned 6 meetups in Amsterdam already in my calendar
    - want to keep focusing on technical and non-technical meetups
  - will try to do my best to serve the community
  - hope to see you then
  - if you want to give a talk, let me know


---

Opus 5 weirdness (Fable 5.2 agreed)


I've searched your local Claude Code transcripts for messages from claude-opus-5 and ranked its prose paragraphs by density; here are four that stand out.

1. quicklooks, 2026-08-21 — a whole test report packed into one sentence:
▎ Failure paths, all verified: malformed reports invalid JSON at line 4, column 1 and still shows the file underneath; empty file errors cleanly; minified expands; 300-deep nesting is refused at the 128 guard rather than blowing the stack; top-level fragments ("just a string") parse.
1. claudius, 2026-08-18 — a list that turns into aphorism halfway through:
▎ The others: reports stamped with the wrong corpus, floors located by filename across rebuilds, compare.py about to tabulate the old models against the new floors, and the tokenizer being half of a perplexity's identity — that last one demonstrated rather than argued, by the classical floor moving 158.8 → 149.8 on a corpus that changed by three words.
1. claudius, 2026-08-31 — quoting itself from days earlier:
▎ That's the corpus ceiling we identified days ago, now demonstrated experimentally rather than argued: "classical Latin is a closed set of about 10M words… no source of any kind creates more Cicero."
1. claudius, 2026-08-17 — self-justifying mid-sentence:
▎ One consequence to handle: changing the fingerprint algorithm invalidates the recorded state by construction, so after this run finishes I'll restamp pipeline.state.json from the current inputs — truthful, since the data on disk is the product of exactly these scripts and pins — then confirm --status comes back clean.

The recurring tics are colon-led openers ("Failure paths, all verified:", "One consequence to handle:"), semicolon chains, "X rather than Y" constructions, and the mid-sentence aside defending its own honesty.

The ranking was a rough heuristic (long sentences, few filler words, heavy punctuation) over 854 prose paragraphs from about 8,500 Opus 5 messages, dated July to September 2026. These are the densest by that measure, not necessarily the strangest. Nothing in the repo was touched.



These are the strangest I found — less dense than the first batch, more oddly voiced. I picked them by eye from a ranked shortlist of about 45 sentences, so "strangest" is my judgement.

1. claudius, 2026-08-19 — epistemology meets Roman brickmaking:
▎ That's a real limitation worth stating rather than papering over: the audit reliably says "this text carries little information", but whether that's a defect or a fact about Roman brickmaking is a question for a human.
2. claudius, 2026-08-28 — answering what was apparently a "how are you":
▎ As for me — this stretch has gone well, though the honest summary of the last few days is that almost everything useful came from pointing code at real data rather than reasoning about it.
3. claudius, 2026-08-17 — a proverb dropped into a bug fix:
▎ That's worth fixing properly rather than explaining away — a metric that cries wolf stops being read:
4. claudius, 2026-08-19 — perplexity with a moral character:
▎ The low tail contains both junk and possibly legitimate text: those EDCS inscriptions are genuinely formulaic Latin, so low perplexity may be honest there.
5. hylon-symposium, 2026-09-06 — config files that lie:
▎ Worth asking this week: if 40 is real, registration needs capping now; if it isn't, fix seats: so the projections stop lying.
6. claudius, 2026-08-15 — referring to itself as a person who needs supervision:
▎ …the same person wrote the code and the claims about it, which is exactly the failure mode a second reviewer is for.
7. claudius, 2026-08-17 — a verdict on a tiny Latin model:
▎ That's honest about the capability, genuinely novel, and actually more interesting than a bad assistant.

What makes them odd is the moral vocabulary applied to inanimate things: "honest" perplexity, "truthful" restamps, "lying" projections, files skipped "silently, forever". "Honest", "quietly", "silently" and "rather than" appear in most of the top-ranked sentences.


---


### JJ initial prompt

build a Swift app that is an advanced showcase of what one can do with the myriahedral map projection of earth. commit frquently, draw inspritation from what is already in Swift built in @../myriamap/ (or look into https://github.com/y-a-v-a/myriamap ). Contrary to the Myriamap app, which showcases timezones, for JJ (the app we're going to build)  this is just one of the potential layouts of earth. Other focus areas can be split on coastline, split on rivers, split in the exact middle of oceans, split along continental cuts in earth, split along population spread, split along rain fall, etc. think of 4 unmentioned suggestions. Feel free to use most of the technical implementation of the myriamap but also draw from the @CAJ103.pdf in this directory to validate your math. Use (visual) tests to assure it is working as expected. Use differemt color palettes, make a light and dark option... in other words, build a solid MacOS app in Swift and astonish the world with what you can build using this great algorithm, as we should consider this a homage to Jarke van Wijk for this great idea of map projection, which we now can show off because we have powerful CPUs/GPUs by now. Amaze us, go burn tokens! I have plenty of tokens, so make something truly great and performant. Make the architecture modular so plugging in other mesh layouts should be possible in the future, the same counts for color palletes, or even continental layouts (imagine we make a projection of the moon or Mars in the future using this tool!). If you want to spin up subagents to support in any form, limit that to no more than 2 subagents at the same time; that should be enough for the work your going for. This is your night shift; it's 19:26 CET so we are not in a hurry, do not take shortcuts to deliver, as said, no hurry. Also, read https://vanwijk.win.tue.nl/myriahedral/ and @README.md of course. Stay close to native and idiomatic Swift, do not add webviews. Add the option to zoom in a projection by cmd-scroll combination and add \"- = +\" zoom icons. Add a simple sh script to build the app (all xcode stuff should be available). Feel free to start and kill the app while testing/checking.